// model/PaymentRecordModel.js
/**
 * 支付记录模型
 */
class PaymentRecordModel {
  constructor(paymentData) {
    this._id = paymentData._id || null;
    this.orderId = paymentData.orderId;
    this.userId = paymentData.userId;
    this.paymentType = paymentData.paymentType; // deposit, balance
    this.amount = paymentData.amount;
    this.paymentMethod = paymentData.paymentMethod || 'wechat';
    this.transactionId = paymentData.transactionId || '';
    this.paymentStatus = paymentData.paymentStatus || 'pending'; // pending, paid, failed, refunded
    this.createTime = paymentData.createTime || new Date();
    this.paidTime = paymentData.paidTime || null;
  }

  /**
   * 验证支付记录数据
   */
  validate() {
    const errors = [];
    
    if (!this.orderId) {
      errors.push('orderId is required');
    }
    
    if (!this.userId) {
      errors.push('userId is required');
    }
    
    if (!this.paymentType || !['deposit', 'balance'].includes(this.paymentType)) {
      errors.push('paymentType must be either deposit or balance');
    }
    
    if (typeof this.amount !== 'number' || this.amount <= 0) {
      errors.push('amount must be a positive number');
    }
    
    if (!['pending', 'paid', 'failed', 'refunded'].includes(this.paymentStatus)) {
      errors.push('paymentStatus must be one of pending, paid, failed, or refunded');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }

  /**
   * 设置支付成功
   */
  setPaid(transactionId) {
    this.paymentStatus = 'paid';
    this.transactionId = transactionId || this.transactionId;
    this.paidTime = new Date();
    this.updateTime = new Date();
  }

  /**
   * 设置支付失败
   */
  setFailed() {
    this.paymentStatus = 'failed';
    this.updateTime = new Date();
  }

  /**
   * 设置退款
   */
  setRefunded() {
    this.paymentStatus = 'refunded';
    this.updateTime = new Date();
  }

  /**
   * 获取用于数据库存储的数据
   */
  toDBFormat() {
    const data = {
      orderId: this.orderId,
      userId: this.userId,
      paymentType: this.paymentType,
      amount: this.amount,
      paymentMethod: this.paymentMethod,
      transactionId: this.transactionId,
      paymentStatus: this.paymentStatus,
      createTime: this.createTime,
      paidTime: this.paidTime
    };
    
    if (this.updateTime) {
      data.updateTime = this.updateTime;
    }
    
    return data;
  }
}

module.exports = PaymentRecordModel;