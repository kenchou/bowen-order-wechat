// model/OrderModel.js
/**
 * 订单模型
 */
class OrderModel {
  constructor(orderData) {
    this._id = orderData._id || null;
    this.orderNo = orderData.orderNo || this.generateOrderNo();
    this.userId = orderData.userId;
    this.productId = orderData.productId;
    this.quantity = orderData.quantity || 1;
    this.orderStatus = orderData.orderStatus || '待支付订金';
    this.orderAmount = orderData.orderAmount;
    this.depositAmount = orderData.depositAmount;
    this.balanceAmount = orderData.balanceAmount;
    this.receiverName = orderData.receiverName;
    this.receiverPhone = orderData.receiverPhone;
    this.deliveryAddress = orderData.deliveryAddress;
    this.remark = orderData.remark || '';
    this.createTime = orderData.createTime || new Date();
    this.updateTime = orderData.updateTime || new Date();
    this.payDepositTime = orderData.payDepositTime || null;
    this.payBalanceTime = orderData.payBalanceTime || null;
    this.productionStartTime = orderData.productionStartTime || null;
    this.shippedTime = orderData.shippedTime || null;
    this.arrivedTime = orderData.arrivedTime || null;
    this.completedTime = orderData.completedTime || null;
  }

  /**
   * 生成订单号
   */
  generateOrderNo() {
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
    
    return `ORD${year}${month}${day}${hour}${minute}${second}${millisecond}${random}`;
  }

  /**
   * 验证订单数据
   */
  validate() {
    const errors = [];
    
    if (!this.userId) {
      errors.push('userId is required');
    }
    
    if (!this.productId) {
      errors.push('productId is required');
    }
    
    if (!this.receiverName) {
      errors.push('receiverName is required');
    }
    
    if (!this.receiverPhone) {
      errors.push('receiverPhone is required');
    }
    
    if (!this.deliveryAddress) {
      errors.push('deliveryAddress is required');
    }
    
    if (typeof this.quantity !== 'number' || this.quantity <= 0) {
      errors.push('quantity must be a positive number');
    }
    
    if (typeof this.orderAmount !== 'number' || this.orderAmount < 0) {
      errors.push('orderAmount must be a non-negative number');
    }
    
    if (typeof this.depositAmount !== 'number' || this.depositAmount < 0) {
      errors.push('depositAmount must be a non-negative number');
    }
    
    if (typeof this.balanceAmount !== 'number' || this.balanceAmount < 0) {
      errors.push('balanceAmount must be a non-negative number');
    }
    
    // 验证金额关系
    if (Math.abs(this.orderAmount - (this.depositAmount + this.balanceAmount)) > 0.01) {
      errors.push('orderAmount must equal depositAmount plus balanceAmount');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }

  /**
   * 获取用于数据库存储的数据
   */
  toDBFormat() {
    return {
      orderNo: this.orderNo,
      userId: this.userId,
      productId: this.productId,
      quantity: this.quantity,
      orderStatus: this.orderStatus,
      orderAmount: this.orderAmount,
      depositAmount: this.depositAmount,
      balanceAmount: this.balanceAmount,
      receiverName: this.receiverName,
      receiverPhone: this.receiverPhone,
      deliveryAddress: this.deliveryAddress,
      remark: this.remark,
      createTime: this.createTime,
      updateTime: this.updateTime,
      payDepositTime: this.payDepositTime,
      payBalanceTime: this.payBalanceTime,
      productionStartTime: this.productionStartTime,
      shippedTime: this.shippedTime,
      arrivedTime: this.arrivedTime,
      completedTime: this.completedTime
    };
  }
}

module.exports = OrderModel;