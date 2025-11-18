// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 添加物流信息云函数
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    // 从事件参数中获取物流信息
    const {
      orderId,
      logisticsNo,
      logisticsProvider
    } = event;

    // 验证必要参数
    if (!orderId || !logisticsNo || !logisticsProvider) {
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
    
    // 验证订单状态是否允许添加物流信息
    if (order.orderStatus !== '生产中' && order.orderStatus !== '已发货') {
      return {
        code: 1003,
        message: '当前订单状态不允许添加物流信息',
        data: null
      };
    }

    // 更新订单的物流信息
    await db.collection('Orders').doc(orderId).update({
      data: {
        logisticsNo: logisticsNo,
        logisticsProvider: logisticsProvider,
        orderStatus: '已发货', // 更新订单状态为已发货
        shippedTime: new Date(), // 设置发货时间
        updateTime: new Date()
      }
    });

    // 在物流信息表中添加记录
    await db.collection('LogisticsInfo').add({
      data: {
        orderId: orderId,
        logisticsNo: logisticsNo,
        logisticsProvider: logisticsProvider,
        currentStatus: '已发货',
        queryTime: new Date(),
        logisticsDetails: [{
          time: new Date().toLocaleString(),
          status: '已发货',
          location: '发货地'
        }]
      }
    });

    // 通知相关人员
    await notifyRelatedParties(orderId, '已发货');

    return {
      code: 0,
      message: 'success',
      data: {
        orderId: orderId,
        logisticsNo: logisticsNo,
        logisticsProvider: logisticsProvider
      }
    };
  } catch (error) {
    console.error('添加物流信息失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 通知相关方
 */
async function notifyRelatedParties(orderId, status) {
  try {
    // 这里可以实现通知逻辑，如发送微信模板消息给用户和销售人员
    console.log(`订单 ${orderId} 状态已更新为 ${status}，正在通知相关方`);
    
    // 实际项目中应该调用微信模板消息API或其他通知机制
    // 通知用户和销售人员订单已发货
  } catch (error) {
    console.error('通知相关方失败:', error);
    // 通知失败不影响物流信息添加
  }
}