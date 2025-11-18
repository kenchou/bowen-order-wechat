// model/UserModel.js
/**
 * 用户模型
 */
class UserModel {
  constructor(userData) {
    this._id = userData._id || null;
    this.openid = userData.openid;
    this.unionid = userData.unionid || '';
    this.nickname = userData.nickname || '';
    this.avatarUrl = userData.avatarUrl || '';
    this.phone = userData.phone || '';
    this.createTime = userData.createTime || new Date();
    this.lastLoginTime = userData.lastLoginTime || new Date();
    this.userType = userData.userType || 'customer'; // customer, salesperson, factory
    this.salespersonId = userData.salespersonId || '';
    this.factoryId = userData.factoryId || '';
    this.permissions = userData.permissions || [];
  }

  /**
   * 验证用户数据
   */
  validate() {
    const errors = [];
    
    if (!this.openid) {
      errors.push('openid is required');
    }
    
    if (!this.userType || !['customer', 'salesperson', 'factory'].includes(this.userType)) {
      errors.push('userType must be one of customer, salesperson, or factory');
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
      openid: this.openid,
      unionid: this.unionid,
      nickname: this.nickname,
      avatarUrl: this.avatarUrl,
      phone: this.phone,
      createTime: this.createTime,
      lastLoginTime: this.lastLoginTime,
      userType: this.userType,
      salespersonId: this.salespersonId,
      factoryId: this.factoryId,
      permissions: this.permissions
    };
  }
}

module.exports = UserModel;