// model/ProductModel.js
/**
 * 产品模型
 */
class ProductModel {
  constructor(productData) {
    this._id = productData._id || null;
    this.productId = productData.productId || this.generateId();
    this.productName = productData.productName;
    this.productDesc = productData.productDesc || '';
    this.price = productData.price;
    this.depositRate = productData.depositRate || 0.3; // 默认30%订金
    this.thumbnailUrl = productData.thumbnailUrl || '';
    this.detailImages = productData.detailImages || [];
    this.status = productData.status || 'active'; // active, inactive
    this.createTime = productData.createTime || new Date();
    this.updateTime = productData.updateTime || new Date();
    this.stockQuantity = productData.stockQuantity || 0;
  }

  /**
   * 生成产品ID
   */
  generateId() {
    return `PROD${Date.now()}${Math.floor(Math.random() * 10000)}`;
  }

  /**
   * 验证产品数据
   */
  validate() {
    const errors = [];
    
    if (!this.productName) {
      errors.push('productName is required');
    }
    
    if (typeof this.price !== 'number' || this.price < 0) {
      errors.push('price must be a non-negative number');
    }
    
    if (typeof this.depositRate !== 'number' || this.depositRate < 0 || this.depositRate > 1) {
      errors.push('depositRate must be a number between 0 and 1');
    }
    
    if (!['active', 'inactive'].includes(this.status)) {
      errors.push('status must be either active or inactive');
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
      productId: this.productId,
      productName: this.productName,
      productDesc: this.productDesc,
      price: this.price,
      depositRate: this.depositRate,
      thumbnailUrl: this.thumbnailUrl,
      detailImages: this.detailImages,
      status: this.status,
      createTime: this.createTime,
      updateTime: this.updateTime,
      stockQuantity: this.stockQuantity
    };
  }
}

module.exports = ProductModel;