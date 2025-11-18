// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 操作日志记录云函数
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    // 从事件参数中获取日志信息
    const {
      operatorId,        // 操作员ID
      operationType,     // 操作类型
      targetId,          // 操作目标ID（如订单ID）
      targetType,        // 操作目标类型（如'order'）
      operationData      // 操作数据详情
    } = event;

    // 验证必要参数
    if (!operatorId || !operationType || !targetId || !targetType) {
      return {
        code: 1000,
        message: '参数不完整',
        data: null
      };
    }

    // 记录操作日志
    const result = await db.collection('OperationLogs').add({
      data: {
        operatorId: operatorId,
        operationType: operationType,
        targetId: targetId,
        targetType: targetType,
        operationData: operationData,
        timestamp: new Date(),
        // 在云函数环境中获取IP地址较为困难，这里留空
        // 实际项目中可能需要通过其他方式获取
        ipAddress: '' 
      }
    });

    return {
      code: 0,
      message: 'success',
      data: {
        logId: result._id,
        timestamp: new Date()
      }
    };
  } catch (error) {
    console.error('记录操作日志失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};

/**
 * 批量记录操作日志
 */
async function batchCreateLogs(logs) {
  const result = await db.collection('OperationLogs').add({
    data: logs
  });
  
  return result;
}

/**
 * 查询操作日志
 */
exports.queryLogs = async (event, context) => {
  try {
    const {
      operatorId,
      operationType,
      targetType,
      targetId,
      startTime,
      endTime,
      page = 1,
      limit = 20
    } = event;

    let queryCondition = {};

    if (operatorId) queryCondition.operatorId = operatorId;
    if (operationType) queryCondition.operationType = operationType;
    if (targetType) queryCondition.targetType = targetType;
    if (targetId) queryCondition.targetId = targetId;
    
    // 时间范围查询
    if (startTime || endTime) {
      queryCondition.timestamp = {};
      if (startTime) queryCondition.timestamp.$gte = new Date(startTime);
      if (endTime) queryCondition.timestamp.$lte = new Date(endTime);
    }

    // 分页查询
    const skipCount = (page - 1) * limit;
    
    const result = await db.collection('OperationLogs')
      .where(queryCondition)
      .skip(skipCount)
      .limit(limit)
      .orderBy('timestamp', 'desc')
      .get();

    // 获取总数
    const countResult = await db.collection('OperationLogs')
      .where(queryCondition)
      .count();

    return {
      code: 0,
      message: 'success',
      data: {
        list: result.data,
        total: countResult.total,
        page: page,
        limit: limit
      }
    };
  } catch (error) {
    console.error('查询操作日志失败:', error);
    return {
      code: 500,
      message: error.message || '服务器内部错误',
      data: null
    };
  }
};