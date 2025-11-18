// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 微信支付云函数 - 统一下单接口
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    // 从事件参数中获取支付信息
    const {
      orderId,
      paymentType,  // 支付类型：deposit(订金) 或 balance(尾款)
      openid        // 用户openid
    } = event;

    // 验证必要参数
    if (!orderId || !paymentType || !openid) {
      return {
        code: 1000,
        message: '参数不完整',
        data: null
      };
    }

    // 获取订单信息
    const orderResult = await db.collection('Orders').doc(orderId).get();
    if (!orderResult.data) {
      return {
        code: 1001,
        message: '订单不存在',
        data: null
      };
    }

    const order = orderResult.data;
    
    // 根据支付类型确定支付金额
    let paymentAmount = 0;
    let description = '';
    
    if (paymentType === 'deposit') {
      paymentAmount = order.depositAmount * 100; // 微信支付金额单位为分
      description = `订单${order.orderNo}订金支付`;
      
      // 验证订单状态是否允许支付订金
      if (order.orderStatus !== '待支付订金') {
        return {
          code: 1003,
          message: '当前订单状态不允许支付订金',
          data: null
        };
      }
    } else if (paymentType === 'balance') {
      paymentAmount = order.balanceAmount * 100; // 微信支付金额单位为分
      description = `订单${order.orderNo}尾款支付`;
      
      // 验证订单状态是否允许支付尾款
      if (order.orderStatus !== '待付尾款' && order.orderStatus !== '已到货') {
        return {
          code: 1003,
          message: '当前订单状态不允许支付尾款',
          data: null
        };
      }
    } else {
      return {
        code: 1000,
        message: '无效的支付类型',
        data: null
      };
    }

    if (paymentAmount <= 0) {
      return {
        code: 1004,
        message: '支付金额必须大于0',
        data: null
      };
    }

    // 生成预支付交易单
    const paymentParams = await generatePaymentParams(
      openid,
      paymentAmount,
      description,
      order.orderNo + '_' + paymentType,
      order.userId
    );

    return {
      code: 0,
      message: 'success',
      data: paymentParams
    };
  } catch (error) {
    console.error('处理支付请求失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 生成支付参数
 * 注意：在实际项目中，这需要调用微信支付API
 */
async function generatePaymentParams(openid, amount, description, outTradeNo, userId) {
  // 注意：在实际项目中，这里应该调用微信支付统一下单API
  // 由于这是一个示例，我们将模拟返回支付参数
  
  console.log(`为用户 ${userId} 生成支付参数`);
  console.log(`OpenID: ${openid}, 金额: ${amount}, 描述: ${description}, 订单号: ${outTradeNo}`);
  
  // 实际的支付参数应包含以下字段
  const paymentParams = {
    appId: wxContext.APPID, // 从上下文获取
    timeStamp: Math.floor(Date.now() / 1000).toString(),
    nonceStr: generateNonceStr(),
    package: `prepay_id=mock_prepay_id_${Date.now()}`,
    signType: 'MD5'
  };
  
  // 计算支付签名 - 这在实际项目中需要正确实现
  paymentParams.paySign = calculatePaySign(paymentParams);
  
  // 在数据库中记录支付请求
  await db.collection('PaymentRecords').add({
    data: {
      orderId: outTradeNo.split('_')[0], // 提取订单ID
      userId: userId,
      paymentType: outTradeNo.split('_')[1], // 订金或尾款
      amount: amount / 100, // 转换回元
      paymentMethod: 'wechat',
      transactionId: '', // 微信返回的交易流水号，支付成功后更新
      paymentStatus: 'pending',
      createTime: new Date(),
      paidTime: null
    }
  });
  
  return paymentParams;
}

/**
 * 生成随机字符串
 */
function generateNonceStr() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let nonceStr = '';
  for (let i = 0; i < 32; i++) {
    nonceStr += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return nonceStr;
}

/**
 * 计算支付签名 - 模拟实现
 * 在实际项目中需要正确实现微信支付签名算法
 */
function calculatePaySign(params) {
  // 这里需要实现微信支付的签名算法
  // 为简化示例，返回固定值
  return 'mock_signature';
}

/**
 * 支付结果通知处理函数
 * 在实际项目中，微信会发送支付结果通知到这个接口
 */
exports.paymentNotify = async (event, context) => {
  try {
    // 解析微信支付结果通知
    const notifyData = event.body;
    
    // 处理支付结果通知
    const result = await handlePaymentNotify(notifyData);
    
    if (result.success) {
      // 返回成功响应给微信
      return {
        statusCode: 200,
        headers: {
          'Content-Type': 'text/xml'
        },
        body: '<xml><return_code><![CDATA[SUCCESS]]></return_code><return_msg><![CDATA[OK]]></return_msg></xml>'
      };
    } else {
      // 返回失败响应给微信
      return {
        statusCode: 200,
        headers: {
          'Content-Type': 'text/xml'
        },
        body: '<xml><return_code><![CDATA[FAIL]]></return_code><return_msg><![CDATA[FAIL]]></return_msg></xml>'
      };
    }
  } catch (error) {
    console.error('处理支付通知失败:', error);
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'text/xml'
      },
      body: '<xml><return_code><![CDATA[FAIL]]></return_code><return_msg><![CDATA[FAIL]]></return_msg></xml>'
    };
  }
};

/**
 * 处理支付通知 - 模拟实现
 */
async function handlePaymentNotify(notifyData) {
  // 这里应该解析微信支付通知的XML数据，验证签名，更新订单状态等
  // 为简化示例，这里仅记录日志
  console.log('收到支付通知:', notifyData);
  
  // 在实际实现中，这里需要：
  // 1. 验证签名
  // 2. 解析支付结果
  // 3. 更新订单状态
  // 4. 更新支付记录状态
  
  return { success: true };
};