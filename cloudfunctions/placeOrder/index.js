// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 创建订单云函数
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();

  try {
    // 从事件参数中获取订单信息
    const {
      productId,
      quantity,
      receiverName,
      receiverPhone,
      deliveryAddress,
      remark
    } = event;

    // 验证必要参数
    if (!productId || !quantity || !receiverName || !receiverPhone || !deliveryAddress) {
      return {
        code: 1000,
        message: '参数不完整',
        data: null
      };
    }

    // 获取产品信息
    const productResult = await db.collection('Products').doc(productId).get();
    if (!productResult.data) {
      return {
        code: 1001,
        message: '产品不存在',
        data: null
      };
    }

    const product = productResult.data;

    // 计算金额
    const orderAmount = product.price * quantity;
    const depositAmount = product.price * product.depositRate * quantity;
    const balanceAmount = orderAmount - depositAmount;

    // 生成订单号
    const orderNo = generateOrderNo();

    // 创建订单对象
    const orderData = {
      orderNo,
      userId: wxContext.OPENID, // 微信用户ID
      productId,
      quantity,
      orderStatus: '待支付订金', // 初始状态
      orderAmount,
      depositAmount,
      balanceAmount,
      receiverName,
      receiverPhone,
      deliveryAddress,
      remark: remark || '',
      createTime: new Date(),
      updateTime: new Date(),
      payDepositTime: null,
      payBalanceTime: null,
      productionStartTime: null,
      shippedTime: null,
      arrivedTime: null,
      completedTime: null
    };

    // 插入订单到数据库
    const result = await db.collection('Orders').add({
      data: orderData
    });

    // 更新产品库存（这里简化处理，实际项目需要考虑并发问题）
    await db.collection('Products').doc(productId).update({
      data: {
        stockQuantity: $.inc(-quantity) // 库存减少
      }
    });

    // 如果订金为0，直接更新订单状态为已支付订金
    if (depositAmount <= 0) {
      await db.collection('Orders').doc(result._id).update({
        data: {
          orderStatus: '已支付订金',
          payDepositTime: new Date()
        }
      });

      // 更新返回数据
      orderData.orderStatus = '已支付订金';
      orderData.payDepositTime = new Date();
    }

    // 准备支付参数（如果需要支付订金）
    let paymentParams = null;
    if (depositAmount > 0) {
      // 在实际项目中，这里应该调用微信支付统一下单API
      // 为演示目的，我们返回一个模拟的支付参数
      paymentParams = {
        appId: wxContext.APPID,
        timeStamp: Math.floor(Date.now() / 1000).toString(),
        nonceStr: generateNonceStr(),
        package: `prepay_id=mock_prepay_id_${result._id}`,
        signType: 'MD5',
        paySign: 'mock_signature'
      };
    }

    return {
      code: 0,
      message: 'success',
      data: {
        orderId: result._id,
        orderNo: orderNo,
        depositAmount: depositAmount,
        balanceAmount: balanceAmount,
        orderAmount: orderAmount,
        orderStatus: orderData.orderStatus,
        // 返回支付参数
        paymentParams: paymentParams,
        // 这里可以返回支付链接等信息
        payUrl: paymentParams ? 'weixin://wxpay/bizpayurl' : '' // 实际项目中应该返回正确的支付链接
      }
    };
  } catch (error) {
    console.error('创建订单失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 生成订单号
 */
function generateOrderNo() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  const second = String(date.getSeconds()).padStart(2, '0');
  const millisecond = String(date.getMilliseconds()).padStart(3, '0');

  // 生成随机数
  const random = String(Math.floor(Math.random() * 10000)).padStart(4, '0');

  return `${year}${month}${day}${hour}${minute}${second}${millisecond}${random}`;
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