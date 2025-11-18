// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 查询物流信息云函数
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    // 从事件参数中获取订单ID
    const { orderId } = event;

    // 验证必要参数
    if (!orderId) {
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
    
    // 检查订单是否有物流信息
    if (!order.logisticsNo) {
      return {
        code: 0,
        message: 'success',
        data: {
          logisticsNo: '',
          provider: '',
          currentStatus: '暂无物流信息',
          details: []
        }
      };
    }

    // 从数据库获取已有物流信息
    const logisticsResult = await db.collection('LogisticsInfo').where({
      orderId: orderId
    }).get();
    
    let logisticsInfo = null;
    if (logisticsResult.data && logisticsResult.data.length > 0) {
      logisticsInfo = logisticsResult.data[0];
    }

    // 模拟物流查询API调用（实际项目中应替换为真实的物流API）
    const simulatedLogistics = await queryLogisticsProvider(order.logisticsNo, order.logisticsProvider);

    // 更新数据库中的物流信息
    if (logisticsInfo) {
      // 更新现有物流记录
      await db.collection('LogisticsInfo').doc(logisticsInfo._id).update({
        data: {
          currentStatus: simulatedLogistics.currentStatus,
          queryTime: new Date(),
          logisticsDetails: simulatedLogistics.details
        }
      });
    } else {
      // 创建新的物流记录
      await db.collection('LogisticsInfo').add({
        data: {
          orderId: orderId,
          logisticsNo: order.logisticsNo,
          logisticsProvider: order.logisticsProvider || '未知',
          currentStatus: simulatedLogistics.currentStatus,
          queryTime: new Date(),
          logisticsDetails: simulatedLogistics.details
        }
      });
    }

    // 检查是否已到达（根据物流状态判断）
    if (isPackageDelivered(simulatedLogistics.currentStatus)) {
      // 自动更新订单状态为"已到货"
      await updateOrderStatus(orderId, '已到货');
      
      // 发送通知给销售人员催收尾款
      await notifySalesForFinalPayment(orderId);
    }

    return {
      code: 0,
      message: 'success',
      data: {
        logisticsNo: order.logisticsNo,
        provider: order.logisticsProvider || '未知',
        currentStatus: simulatedLogistics.currentStatus,
        details: simulatedLogistics.details
      }
    };
  } catch (error) {
    console.error('查询物流信息失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 模拟物流商查询API
 * 实际项目中应替换为真实的物流API
 */
async function queryLogisticsProvider(logisticsNo, logisticsProvider) {
  // 这里模拟物流API的响应
  // 实际项目中应使用真实的物流API接口，如快递鸟、爱查快递等
  try {
    // 在真实项目中，这里应该调用第三方物流API
    // 例如：const response = await axios.get(`https://api.logistics.com/track?no=${logisticsNo}`);
    // 为模拟目的，我们生成模拟的物流信息

    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500));

    // 根据物流单号生成模拟物流轨迹
    const states = generateLogisticsTrack(logisticsNo);
    const currentStatus = states[states.length - 1].status;

    return {
      currentStatus: currentStatus,
      details: states
    };
  } catch (error) {
    console.error(`查询物流信息失败: ${logisticsNo}`, error);

    // 如果查询失败，根据配置决定是记录失败还是重试
    return {
      currentStatus: '查询失败',
      details: [{
        time: new Date().toLocaleString(),
        status: '查询失败',
        location: '系统'
      }]
    };
  }
}

/**
 * 根据物流单号生成模拟物流轨迹
 */
function generateLogisticsTrack(logisticsNo) {
  // 根据当前时间生成物流信息
  const now = new Date();
  const track = [];

  // 根据时间生成不同的物流状态
  const hoursAgo = Math.floor((now - new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000)) / (60 * 60 * 1000));

  // 添加揽收信息
  track.push({
    time: new Date(now.getTime() - 72 * 60 * 60 * 1000).toLocaleString(), // 3天前
    status: '已揽收',
    location: '商家发货地'
  });

  // 添加运输过程
  track.push({
    time: new Date(now.getTime() - 48 * 60 * 60 * 1000).toLocaleString(), // 2天前
    status: '运输中',
    location: '省级分拨中心'
  });

  track.push({
    time: new Date(now.getTime() - 24 * 60 * 60 * 1000).toLocaleString(), // 1天前
    status: '运输中',
    location: '市级分拨中心'
  });

  // 根据时间随机决定最终状态
  const randomStatus = Math.random();
  if (randomStatus > 0.7) {
    // 已签收
    track.push({
      time: now.toLocaleString(),
      status: '已签收',
      location: '收件地址'
    });
  } else if (randomStatus > 0.4) {
    // 运输中或派送中
    track.push({
      time: now.toLocaleString(),
      status: Math.random() > 0.5 ? '运输中' : '派送中',
      location: '本地配送站'
    });
  } else {
    // 运输中
    track.push({
      time: now.toLocaleString(),
      status: '运输中',
      location: '区域转运中心'
    });
  }

  return track;
}

/**
 * 定时查询物流状态
 * 在实际项目中，这可以通过定时触发器实现
 */
exports.scheduleLogisticsCheck = async (event, context) => {
  try {
    console.log('开始执行定时物流查询...');

    // 查询所有已发货但未确认到达的订单
    const orders = await db.collection('Orders')
      .where({
        orderStatus: '已发货',
        arrivedTime: db.command.eq(null) // 未记录到达时间
      })
      .get();

    let updatedCount = 0;

    for (const order of orders.data) {
      try {
        // 查询物流信息
        const logisticsResult = await exports.main({
          orderId: order._id
        }, context);

        if (logisticsResult.code === 0) {
          updatedCount++;
          console.log(`订单 ${order.orderNo} 物流信息已更新`);
        }
      } catch (orderError) {
        console.error(`更新订单 ${order._id} 物流信息失败:`, orderError);
      }
    }

    return {
      code: 0,
      message: 'success',
      data: {
        checkedOrders: orders.data.length,
        updatedCount: updatedCount,
        timestamp: new Date()
      }
    };
  } catch (error) {
    console.error('定时物流查询失败:', error);
    return {
      code: 500,
      message: error.message || '定时查询失败',
      data: null
    };
  }
};

/**
 * 检查包裹是否已送达
 */
function isPackageDelivered(currentStatus) {
  const deliveredStatuses = ['已签收', '已送达', '已取件', '已代收'];
  return deliveredStatuses.some(status => currentStatus.includes(status));
}

/**
 * 更新订单状态
 */
async function updateOrderStatus(orderId, newStatus) {
  try {
    await db.collection('Orders').doc(orderId).update({
      data: {
        orderStatus: newStatus,
        updateTime: new Date()
      }
    });
    console.log(`订单 ${orderId} 状态已更新为 ${newStatus}`);
  } catch (error) {
    console.error(`更新订单 ${orderId} 状态失败:`, error);
  }
}

/**
 * 通知销售人员催收尾款
 */
async function notifySalesForFinalPayment(orderId) {
  try {
    // 这里应该实现微信模板消息或其他通知方式
    // 暂时仅记录日志
    console.log(`需要通知销售人员订单 ${orderId} 已到达，可以催收尾款`);
    
    // 实际项目中应该调用微信模板消息API或其他通知机制
  } catch (error) {
    console.error(`通知销售人员失败:`, error);
  }
}