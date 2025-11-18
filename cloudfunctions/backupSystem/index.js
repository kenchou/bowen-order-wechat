// 云函数入口文件 - 用于备份策略
// 注意：这只是一个示例，实际的备份应该通过云开发平台的备份功能或定时触发器实现

const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 数据备份云函数
 * 这个函数用于执行数据备份操作
 * 在实际应用中，应该通过定时触发器定期执行
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  try {
    const { type = 'incremental' } = event; // 'incremental' 或 'full'

    console.log(`开始执行${type === 'full' ? '全量' : '增量'}备份...`);
    
    // 根据备份类型执行不同的备份逻辑
    let backupResult;
    
    if (type === 'full') {
      backupResult = await performFullBackup();
    } else {
      backupResult = await performIncrementalBackup();
    }
    
    // 记录备份日志
    await logBackupOperation(type, backupResult);
    
    return {
      code: 0,
      message: 'success',
      data: {
        type: type,
        result: backupResult,
        timestamp: new Date()
      }
    };
  } catch (error) {
    console.error('备份操作失败:', error);
    return {
      code: 500,
      message: error.message || '备份操作失败',
      data: null
    };
  }
};

/**
 * 执行全量备份
 * 在实际项目中，这可能涉及将数据导出到云存储或其他备份位置
 */
async function performFullBackup() {
  try {
    // 获取所有需要备份的集合
    const collections = ['Users', 'Products', 'Orders', 'OrderDetails', 'LogisticsInfo', 'PaymentRecords', 'OperationLogs', 'Notifications'];
    
    const backupData = {};
    
    // 备份每个集合的数据
    for (const collectionName of collections) {
      const result = await db.collection(collectionName).get();
      backupData[collectionName] = result.data;
    }
    
    // 在实际应用中，这里应该将备份数据存储到安全的位置
    // 例如：上传到云存储、发送到外部备份服务等
    console.log('全量备份完成，涉及集合数:', collections.length);
    
    return {
      status: 'completed',
      collectionsBackedUp: collections.length,
      totalRecords: Object.keys(backupData).reduce((total, collection) => total + backupData[collection].length, 0),
      message: '全量备份成功'
    };
  } catch (error) {
    console.error('执行全量备份失败:', error);
    return {
      status: 'failed',
      error: error.message,
      message: '全量备份失败'
    };
  }
}

/**
 * 执行增量备份
 * 增量备份通常备份最近更改的数据
 */
async function performIncrementalBackup() {
  try {
    // 计算备份时间范围（例如：过去24小时）
    const now = new Date();
    const last24Hours = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    
    // 获取最近更改的数据
    const collections = ['Users', 'Products', 'Orders', 'OrderDetails', 'LogisticsInfo', 'PaymentRecords', 'OperationLogs', 'Notifications'];
    const backupData = {};
    
    for (const collectionName of collections) {
      // 查询最近更新的记录（假设集合中有 updateTime 或 createTime 字段）
      const result = await db.collection(collectionName)
        .where($.or([
          { updateTime: $.gte(last24Hours) },
          { createTime: $.gte(last24Hours) },
          { _updateTime: $.gte(last24Hours) }  // 云开发自动添加的时间字段
        ]))
        .get();
        
      backupData[collectionName] = result.data;
    }
    
    // 在实际应用中，这里应该将增量备份数据存储到安全的位置
    console.log('增量备份完成，时间范围:', last24Hours, '至', now);
    
    return {
      status: 'completed',
      collectionsBackedUp: collections.length,
      totalRecords: Object.keys(backupData).reduce((total, collection) => total + backupData[collection].length, 0),
      timeRange: { start: last24Hours, end: now },
      message: '增量备份成功'
    };
  } catch (error) {
    console.error('执行增量备份失败:', error);
    return {
      status: 'failed',
      error: error.message,
      message: '增量备份失败'
    };
  }
}

/**
 * 记录备份操作
 */
async function logBackupOperation(type, result) {
  try {
    await db.collection('BackupLogs').add({
      data: {
        type: type,
        result: result,
        timestamp: new Date(),
        status: result.status
      }
    });
  } catch (error) {
    console.error('记录备份日志失败:', error);
    // 记录日志失败不应影响主流程
  }
}

/**
 * 清理旧备份（可选功能）
 * 在实际应用中，可能需要定期清理旧的备份以节省存储空间
 */
exports.cleanupOldBackups = async (event, context) => {
  try {
    const { daysToKeep = 30 } = event; // 保留天数
    
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);
    
    // 在实际应用中，这里应该清理超过指定天数的旧备份
    console.log(`清理 ${daysToKeep} 天前的备份...`);
    
    return {
      code: 0,
      message: '清理完成',
      data: {
        cutoffDate: cutoffDate,
        daysToKeep: daysToKeep
      }
    };
  } catch (error) {
    console.error('清理旧备份失败:', error);
    return {
      code: 500,
      message: error.message || '清理操作失败',
      data: null
    };
  }
};