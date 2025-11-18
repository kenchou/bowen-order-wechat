// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 设置用户角色和权限云函数
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    // 从事件参数中获取用户角色信息
    const {
      userId,
      userType,  // customer, salesperson, factory
      permissions = []
    } = event;

    // 验证必要参数
    if (!userId || !userType) {
      return {
        code: 1000,
        message: '参数不完整',
        data: null
      };
    }

    // 根据用户类型设置默认权限
    const defaultPermissions = getDefaultPermissionsByType(userType);
    const finalPermissions = permissions.length > 0 ? permissions : defaultPermissions;

    // 更新用户的角色信息
    const result = await db.collection('Users').doc(userId).update({
      data: {
        userType: userType,
        permissions: finalPermissions,
        updateTime: new Date()
      }
    });

    return {
      code: 0,
      message: 'success',
      data: {
        userId: userId,
        userType: userType,
        permissions: finalPermissions
      }
    };
  } catch (error) {
    console.error('设置用户角色失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 根据用户类型获取默认权限
 */
function getDefaultPermissionsByType(userType) {
  const permissionsMap = {
    customer: [
      'view:own-orders',      // 查看自己的订单
      'create:order',         // 创建订单
      'pay:deposit',          // 支付订金
      'pay:balance',          // 支付尾款
      'view:product',         // 查看产品
      'update:profile'        // 更新个人信息
    ],
    salesperson: [
      'view:assigned-orders', // 查看负责的订单
      'update:order-status',  // 更新订单状态
      'view:customer-info',   // 查看客户信息
      'view:payment-info',    // 查看支付信息
      'notify:customer',      // 通知客户
      'view:logistics'        // 查看物流信息
    ],
    factory: [
      'view:assigned-orders', // 查看负责的订单
      'update:order-status',  // 更新订单状态（生产相关的）
      'add:logistics',        // 添加物流信息
      'mark:production-failed' // 标记生产失败
    ]
  };
  
  return permissionsMap[userType] || [];
}

/**
 * 验证用户权限
 */
exports.checkPermission = async (event, context) => {
  try {
    const { userId, requiredPermission } = event;
    
    if (!userId || !requiredPermission) {
      return {
        code: 1000,
        message: '参数不完整',
        data: null
      };
    }
    
    // 获取用户信息
    const userResult = await db.collection('Users').doc(userId).get();
    
    if (!userResult.data) {
      return {
        code: 1001,
        message: '用户不存在',
        data: null
      };
    }
    
    const user = userResult.data;
    const hasPermission = user.permissions && user.permissions.includes(requiredPermission);
    
    return {
      code: 0,
      message: 'success',
      data: {
        userId: userId,
        hasPermission: hasPermission,
        requiredPermission: requiredPermission
      }
    };
  } catch (error) {
    console.error('检查用户权限失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 为新用户设置默认角色
 */
exports.setDefaultRole = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    // 对于新注册的用户，设置默认为customer角色
    const { userId, openid } = event;
    
    // 获取用户当前信息
    const userResult = await db.collection('Users').doc(userId).get();
    
    if (!userResult.data) {
      return {
        code: 1001,
        message: '用户不存在',
        data: null
      };
    }
    
    // 如果用户还没有设置角色，设置默认角色为customer
    if (!userResult.data.userType) {
      await db.collection('Users').doc(userId).update({
        data: {
          userType: 'customer',
          permissions: getDefaultPermissionsByType('customer'),
          updateTime: new Date()
        }
      });
      
      console.log(`用户 ${userId} 设置为默认角色 customer`);
    }
    
    return {
      code: 0,
      message: 'success',
      data: {
        userId: userId,
        userType: 'customer'
      }
    };
  } catch (error) {
    console.error('设置默认角色失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 获取用户角色和权限列表
 */
exports.getUserRolesPermissions = async (event, context) => {
  try {
    const { userId } = event;
    
    if (!userId) {
      return {
        code: 1000,
        message: '缺少用户ID',
        data: null
      };
    }
    
    const userResult = await db.collection('Users').doc(userId).get();
    
    if (!userResult.data) {
      return {
        code: 1001,
        message: '用户不存在',
        data: null
      };
    }
    
    const user = userResult.data;
    
    return {
      code: 0,
      message: 'success',
      data: {
        userId: user._id,
        userType: user.userType,
        permissions: user.permissions || [],
        nickname: user.nickname
      }
    };
  } catch (error) {
    console.error('获取用户角色权限失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};