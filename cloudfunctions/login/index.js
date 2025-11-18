// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

// 微信API配置 - 在实际项目中应该从环境变量或配置中获取
const WX_CONFIG = {
  appid: 'your-app-id',
  secret: 'your-app-secret'
};

/**
 * 微信登录云函数
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    // 从事件参数中获取登录凭证
    const { code } = event;

    // 验证必要参数
    if (!code) {
      return {
        code: 1000,
        message: '参数不完整',
        data: null
      };
    }

    // 通过code获取用户的openid和session_key
    const tokenResult = await getAccessToken(code);
    
    if (tokenResult.errcode) {
      return {
        code: 1001,
        message: tokenResult.errmsg || '获取用户信息失败',
        data: null
      };
    }

    const { openid, unionid, session_key } = tokenResult;

    // 检查用户是否已存在
    const userQuery = await db.collection('Users').where({
      openid: openid
    }).get();

    let userRecord;
    let isNewUser = false;

    if (userQuery.data && userQuery.data.length > 0) {
      // 用户已存在，更新最后登录时间
      userRecord = userQuery.data[0];
      await db.collection('Users').doc(userRecord._id).update({
        data: {
          lastLoginTime: new Date()
        }
      });
    } else {
      // 创建新用户
      const newUser = {
        openid: openid,
        unionid: unionid || '',
        nickname: '微信用户',
        avatarUrl: '',
        phone: '',
        createTime: new Date(),
        lastLoginTime: new Date(),
        userType: 'customer', // 默认为普通客户
        salespersonId: '', // 如果是客户，关联的销售人员ID
        factoryId: '' // 如果是销售人员或工厂，关联的工厂ID
      };

      const addUserResult = await db.collection('Users').add({
        data: newUser
      });

      userRecord = {
        _id: addUserResult._id,
        ...newUser
      };
      isNewUser = true;
    }

    // 生成自定义登录态（简单实现，实际项目中应使用更安全的方式）
    const token = generateToken(userRecord._id, openid);

    return {
      code: 0,
      message: 'success',
      data: {
        token: token,
        isNewUser: isNewUser,
        userInfo: {
          userId: userRecord._id,
          openid: userRecord.openid,
          unionid: userRecord.unionid,
          nickname: userRecord.nickname,
          avatarUrl: userRecord.avatarUrl,
          userType: userRecord.userType,
          phone: userRecord.phone
        }
      }
    };
  } catch (error) {
    console.error('登录处理失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 获取微信访问令牌
 */
async function getAccessToken(code) {
  // 在云开发环境中，我们不需要直接调用微信API获取用户信息
  // 因为wxContext已包含用户的openid等信息
  // 但为了演示完整流程，这里保留调用微信API的示例
  
  // 实际上，在云函数中可以通过wx-server-sdk直接获取用户信息
  return {
    openid: wxContext.OPENID,
    unionid: wxContext.UNIONID,
    scope: 'authorized'
  };
  
  // 如果需要直接调用微信API，可以使用以下代码：
  /*
  const url = `https://api.weixin.qq.com/sns/jscode2session?appid=${WX_CONFIG.appid}&secret=${WX_CONFIG.secret}&js_code=${code}&grant_type=authorization_code`;
  
  const result = await axios.get(url);
  return result.data;
  */
}

/**
 * 生成自定义登录态
 * 注意：在实际项目中，应该使用更安全的token生成和验证机制
 */
function generateToken(userId, openid) {
  // 这里使用简单的token生成，实际项目中应使用JWT或其他安全机制
  const timestamp = Date.now();
  const simpleToken = `${userId}_${openid}_${timestamp}`;
  
  // 在实际应用中，你可能需要将token存储在数据库中以供验证
  // 并实现token的过期和刷新机制
  
  return simpleToken;
}