// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 通知销售人员云函数
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    // 从事件参数中获取通知信息
    const {
      orderId,
      notificationType, // 通知类型，如 'payment_due'（催收尾款）、'order_update'（订单更新）等
      message
    } = event;

    // 验证必要参数
    if (!orderId || !notificationType) {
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

    // 根据通知类型处理不同的通知逻辑
    let notificationTitle = '';
    let notificationContent = '';
    
    switch (notificationType) {
      case 'payment_due':
        notificationTitle = '尾款催收通知';
        notificationContent = `订单 ${order.orderNo} 已到达，客户需支付尾款 ¥${order.balanceAmount}`;
        break;
      case 'order_update':
        notificationTitle = '订单状态更新';
        notificationContent = `订单 ${order.orderNo} 状态已更新为 ${order.orderStatus}`;
        break;
      case 'production_failed':
        notificationTitle = '生产失败通知';
        notificationContent = `订单 ${order.orderNo} 生产失败，需要处理`;
        break;
      default:
        notificationTitle = '订单通知';
        notificationContent = message || `订单 ${order.orderNo} 有新的状态更新`;
        break;
    }

    // 获取订单关联的销售人员信息
    const salespersonInfo = await getSalespersonByOrder(order);
    
    if (!salespersonInfo) {
      return {
        code: 1004,
        message: '未找到相关销售人员',
        data: null
      };
    }

    // 发送微信模板消息给销售人员
    const templateMsgResult = await sendTemplateMessageToSalesperson(
      salespersonInfo.openid, 
      notificationTitle, 
      notificationContent, 
      orderId
    );

    // 在通知表中记录通知信息
    await db.collection('Notifications').add({
      data: {
        orderId: orderId,
        targetUserId: salespersonInfo.userId,
        notificationType: notificationType,
        title: notificationTitle,
        content: notificationContent,
        status: templateMsgResult.success ? 'sent' : 'failed',
        sendTime: new Date(),
        messageResult: templateMsgResult
      }
    });

    return {
      code: 0,
      message: 'success',
      data: {
        orderId: orderId,
        salespersonId: salespersonInfo.userId,
        notificationSent: templateMsgResult.success
      }
    };
  } catch (error) {
    console.error('通知销售人员失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 根据订单获取销售人员信息
 */
async function getSalespersonByOrder(order) {
  // 这里应该从数据库中获取订单关联的销售人员信息
  // 实际项目中可能需要查询 Users 表或其他表
  try {
    // 模拟查询销售人员信息
    const userResult = await db.collection('Users').doc(order.salespersonId).get();
    
    if (userResult.data) {
      return userResult.data;
    }
    
    return null;
  } catch (error) {
    console.error('获取销售人员信息失败:', error);
    return null;
  }
}

/**
 * 发送模板消息给销售人员
 */
async function sendTemplateMessageToSalesperson(openid, title, content, orderId) {
  try {
    // 实际项目中需要配置模板ID
    // 使用 wx-server-sdk 发送模板消息
    const result = await cloud.openapi.templateMessage.send({
      touser: openid,
      templateId: 'your_template_id_here', // 这里需要替换为实际的模板ID
      page: `pages/order/detail/detail?orderId=${orderId}`,
      data: {
        keyword1: {
          value: title
        },
        keyword2: {
          value: content
        },
        keyword3: {
          value: new Date().toLocaleString()
        }
      }
    });

    return {
      success: true,
      messageId: result.msgId,
      timestamp: new Date()
    };
  } catch (error) {
    console.error('发送模板消息失败:', error);
    // 如果发送失败，可以记录到通知失败队列，稍后重试
    await recordNotificationFailure({
      openid,
      title,
      content,
      orderId,
      error: error.message
    });

    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * 记录通知失败
 */
async function recordNotificationFailure(failureInfo) {
  try {
    await db.collection('NotificationFailures').add({
      data: {
        ...failureInfo,
        createTime: new Date(),
        retryCount: 0,
        status: 'pending'
      }
    });
  } catch (error) {
    console.error('记录通知失败信息失败:', error);
  }
}

/**
 * 通用通知发送函数
 */
exports.sendNotification = async (event, context) => {
  try {
    const {
      openid,           // 接收者openid
      notificationType, // 通知类型
      title,            // 通知标题
      content,          // 通知内容
      orderId,          // 相关订单ID
      templateId        // 模板ID
    } = event;

    if (!openid || !title || !content) {
      return {
        code: 1000,
        message: '参数不完整',
        data: null
      };
    }

    // 根据不同类型发送不同的通知
    const result = await sendTemplateMessageToSalesperson(openid, title, content, orderId);

    // 在通知表中记录
    await db.collection('Notifications').add({
      data: {
        openid: openid,
        orderId: orderId || '',
        notificationType: notificationType || 'general',
        title: title,
        content: content,
        status: result.success ? 'sent' : 'failed',
        sendTime: new Date(),
        messageId: result.messageId || null
      }
    });

    return {
      code: 0,
      message: 'success',
      data: {
        notificationSent: result.success,
        messageId: result.messageId
      }
    };
  } catch (error) {
    console.error('发送通知失败:', error);
    return {
      code: 500,
      message: error.message || '发送通知失败',
      data: null
    };
  }
};

/**
 * 批量发送通知
 */
exports.sendBatchNotifications = async (event, context) => {
  try {
    const { notifications } = event; // notifications 是一个数组，包含多个通知对象

    if (!notifications || !Array.isArray(notifications)) {
      return {
        code: 1000,
        message: '参数不完整',
        data: null
      };
    }

    const results = [];
    let successCount = 0;
    let failCount = 0;

    // 逐个发送通知
    for (const notification of notifications) {
      try {
        const result = await exports.sendNotification({
          openid: notification.openid,
          notificationType: notification.notificationType,
          title: notification.title,
          content: notification.content,
          orderId: notification.orderId,
          templateId: notification.templateId
        }, context);

        results.push({
          ...notification,
          success: result.code === 0
        });

        if (result.code === 0) {
          successCount++;
        } else {
          failCount++;
        }
      } catch (itemError) {
        console.error('批量发送单条通知失败:', itemError);
        results.push({
          ...notification,
          success: false,
          error: itemError.message
        });
        failCount++;
      }
    }

    return {
      code: 0,
      message: 'success',
      data: {
        total: notifications.length,
        successCount: successCount,
        failCount: failCount,
        results: results
      }
    };
  } catch (error) {
    console.error('批量发送通知失败:', error);
    return {
      code: 500,
      message: error.message || '批量发送通知失败',
      data: null
    };
  }
};