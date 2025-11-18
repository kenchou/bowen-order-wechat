// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 处理生产失败订单云函数
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    // 从事件参数中获取订单信息
    const {
      orderId,
      failureReason, // 失败原因
      operatorId,    // 操作员ID（工厂ID）
      remark         // 备注
    } = event;

    // 验证必要参数
    if (!orderId || !failureReason || !operatorId) {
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
    
    // 验证订单状态是否允许标记为生产失败
    if (order.orderStatus !== '生产中') {
      return {
        code: 1003,
        message: '只有生产中的订单才能标记为生产失败',
        data: null
      };
    }

    // 更新订单状态为生产失败
    await db.collection('Orders').doc(orderId).update({
      data: {
        orderStatus: '生产失败',
        updateTime: new Date(),
        remark: remark || order.remark || ''
      }
    });

    // 记录生产失败操作日志
    await recordOperationLog({
      operatorId: operatorId,
      operationType: 'production_failure',
      targetId: orderId,
      targetType: 'order',
      operationData: {
        previousStatus: '生产中',
        newStatus: '生产失败',
        failureReason: failureReason,
        remark: remark
      }
    });

    // 通知销售人员订单生产失败
    const notifyResult = await notifySalesOfProductionFailure(orderId, failureReason);

    // 如果是客户已经支付了订金，可能需要处理退款流程
    // 这里我们记录需要退款的信息，实际退款需要线下处理（根据规格说明）
    if (order.depositAmount > 0 && order.payDepositTime) {
      console.log(`订单 ${orderId} 需要线下处理订金退款`);
      // 可以记录到退款待处理表中
    }

    return {
      code: 0,
      message: 'success',
      data: {
        orderId: orderId,
        orderStatus: '生产失败',
        notifySalesSuccess: notifyResult.success
      }
    };
  } catch (error) {
    console.error('处理生产失败订单失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 记录操作日志
 */
async function recordOperationLog(logData) {
  try {
    await db.collection('OperationLogs').add({
      data: {
        operatorId: logData.operatorId,
        operationType: logData.operationType,
        targetId: logData.targetId,
        targetType: logData.targetType,
        operationData: logData.operationData,
        timestamp: new Date(),
        ipAddress: '' // 在云函数中可能无法直接获取IP地址
      }
    });
  } catch (error) {
    console.error('记录操作日志失败:', error);
    // 记录日志失败不应该影响主流程
  }
}

/**
 * 通知销售人员生产失败
 */
async function notifySalesOfProductionFailure(orderId, failureReason) {
  try {
    // 这里应该调用通知销售人员的云函数，或直接发送微信模板消息
    const notifyResult = await cloud.callFunction({
      name: 'notifySales',
      data: {
        orderId: orderId,
        notificationType: 'production_failed',
        message: `订单生产失败，失败原因: ${failureReason}`
      }
    });
    
    return {
      success: true,
      result: notifyResult
    };
  } catch (error) {
    console.error('通知销售人员失败:', error);
    return {
      success: false,
      error: error.message
    };
  }
}