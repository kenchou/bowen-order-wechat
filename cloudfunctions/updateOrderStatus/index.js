// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 更新订单状态云函数
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    // 从事件参数中获取订单信息
    const {
      orderId,
      newStatus,
      operatorType, // 操作员类型: salesperson/factory
      remark
    } = event;

    // 验证必要参数
    if (!orderId || !newStatus || !operatorType) {
      return {
        code: 1000,
        message: '参数不完整',
        data: null
      };
    }

    // 获取当前订单信息
    const orderResult = await db.collection('Orders').doc(orderId).get();
    if (!orderResult.data) {
      return {
        code: 1001,
        message: '订单不存在',
        data: null
      };
    }

    const order = orderResult.data;
    
    // 验证操作权限和状态转换规则
    const validationResult = validateStatusTransition(order.orderStatus, newStatus, operatorType);
    if (!validationResult.valid) {
      return {
        code: 1003,
        message: validationResult.message,
        data: null
      };
    }

    // 准备更新数据
    const updateData = {
      orderStatus: newStatus,
      updateTime: new Date()
    };

    // 根据不同状态设置特定时间
    switch (newStatus) {
      case '生产中':
        updateData.productionStartTime = new Date();
        break;
      case '已发货':
        updateData.shippedTime = new Date();
        break;
      case '已到货':
        updateData.arrivedTime = new Date();
        break;
      case '已完成':
        updateData.completedTime = new Date();
        break;
      case '生产失败':
        // 生产失败的特殊处理
        break;
    }

    // 如果有备注，也更新备注
    if (remark) {
      updateData.remark = remark;
    }

    // 更新订单状态
    await db.collection('Orders').doc(orderId).update({
      data: updateData
    });

    // 发送通知给相关人员
    await sendNotification(orderId, newStatus, operatorType);

    return {
      code: 0,
      message: 'success',
      data: {
        updatedOrder: {
          ...order,
          ...updateData
        }
      }
    };
  } catch (error) {
    console.error('更新订单状态失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 验证订单状态转换是否合法
 */
function validateStatusTransition(currentStatus, newStatus, operatorType) {
  // 定义状态转换规则
  const validTransitions = {
    '待支付订金': {
      allowed: ['已支付订金'],
      operator: ['system'] // 通常是支付系统触发
    },
    '已支付订金': {
      allowed: ['生产中'],
      operator: ['factory']
    },
    '生产中': {
      allowed: ['已发货', '生产失败'],
      operator: ['factory']
    },
    '已发货': {
      allowed: ['已到货'],
      operator: ['system', 'logistics'] // 系统通过物流API检测
    },
    '已到货': {
      allowed: ['待付尾款'],
      operator: ['system']
    },
    '待付尾款': {
      allowed: ['已收尾款'],
      operator: ['system', 'user'] // 用户支付时触发
    },
    '已收尾款': {
      allowed: ['已完成'],
      operator: ['system'] // 自动完成
    },
    '生产失败': {
      allowed: [], // 生产失败是终端状态，不可再转换
      operator: ['factory']
    },
    '已完成': {
      allowed: [], // 已完成是终端状态，不可再转换
      operator: ['system']
    }
  };

  const transitions = validTransitions[currentStatus];
  if (!transitions) {
    return {
      valid: false,
      message: `当前订单状态 "${currentStatus}" 不支持状态转换`
    };
  }

  if (!transitions.allowed.includes(newStatus)) {
    return {
      valid: false,
      message: `从状态 "${currentStatus}" 到 "${newStatus}" 的转换不允许`
    };
  }

  if (!transitions.operator.includes(operatorType) && !transitions.operator.includes('system')) {
    return {
      valid: false,
      message: `${operatorType} 没有权限将订单状态从 "${currentStatus}" 转换为 "${newStatus}"`
    };
  }

  // 额外的业务规则验证
  if (currentStatus === newStatus) {
    return {
      valid: false,
      message: '订单状态未发生变化，无需更新'
    };
  }

  return {
    valid: true,
    message: '状态转换验证通过'
  };
}

/**
 * 发送通知给相关人员
 */
async function sendNotification(orderId, newStatus, operatorType) {
  try {
    // 这里可以实现通知逻辑，如发送微信模板消息给用户或销售人员
    // 暂时留空，实际项目中需要实现具体的通知逻辑
    console.log(`订单 ${orderId} 状态已更新为 ${newStatus}，操作人类型: ${operatorType}`);
    
    // 可以根据新状态发送不同类型的通知
    switch (newStatus) {
      case '已发货':
        // 通知用户和销售人员
        break;
      case '已到货':
        // 通知销售人员和用户
        break;
      case '生产失败':
        // 通知销售人员
        break;
      default:
        // 其他状态变化的通知
        break;
    }
  } catch (error) {
    console.error('发送通知失败:', error);
    // 通知发送失败不应该影响订单状态更新
  }
}