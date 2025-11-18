// model/LogisticsInfoModel.js
/**
 * 物流信息模型
 */
class LogisticsInfoModel {
  constructor(logisticsData) {
    this._id = logisticsData._id || null;
    this.orderId = logisticsData.orderId;
    this.logisticsNo = logisticsData.logisticsNo;
    this.logisticsProvider = logisticsData.logisticsProvider;
    this.currentStatus = logisticsData.currentStatus || '已揽收';
    this.queryTime = logisticsData.queryTime || new Date();
    this.logisticsDetails = logisticsData.logisticsDetails || [];
  }

  /**
   * 验证物流信息数据
   */
  validate() {
    const errors = [];
    
    if (!this.orderId) {
      errors.push('orderId is required');
    }
    
    if (!this.logisticsNo) {
      errors.push('logisticsNo is required');
    }
    
    if (!this.logisticsProvider) {
      errors.push('logisticsProvider is required');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }

  /**
   * 添加物流详情
   */
  addLogisticsDetail(time, status, location) {
    this.logisticsDetails.push({
      time: time || new Date().toLocaleString(),
      status: status,
      location: location
    });
    
    // 更新当前状态
    this.currentStatus = status;
    this.queryTime = new Date();
  }

  /**
   * 获取用于数据库存储的数据
   */
  toDBFormat() {
    return {
      orderId: this.orderId,
      logisticsNo: this.logisticsNo,
      logisticsProvider: this.logisticsProvider,
      currentStatus: this.currentStatus,
      queryTime: this.queryTime,
      logisticsDetails: this.logisticsDetails
    };
  }
}

module.exports = LogisticsInfoModel;