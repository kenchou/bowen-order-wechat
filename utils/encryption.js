// utils/encryption.js
const CryptoJS = require('crypto-js');

/**
 * 数据加密工具类
 * 根据项目要求，对敏感用户信息进行加密存储
 */
class DataEncryption {
  constructor() {
    // 从配置文件获取加密密钥
    const config = require('../config/index.js');
    this.secretKey = config.encryption.key;
    this.algorithm = config.encryption.algorithm;
  }

  /**
   * 加密数据
   * @param {string|object} data - 要加密的数据
   * @returns {string} - 加密后的数据
   */
  encrypt(data) {
    try {
      // 如果传入的是对象，先转换为JSON字符串
      const stringData = typeof data === 'object' ? JSON.stringify(data) : data;
      
      // 使用AES算法加密
      const encrypted = CryptoJS.AES.encrypt(stringData, this.secretKey).toString();
      return encrypted;
    } catch (error) {
      console.error('加密失败:', error);
      throw new Error('数据加密失败');
    }
  }

  /**
   * 解密数据
   * @param {string} encryptedData - 要解密的数据
   * @returns {string|object} - 解密后的数据
   */
  decrypt(encryptedData) {
    try {
      // 使用AES算法解密
      const decrypted = CryptoJS.AES.decrypt(encryptedData, this.secretKey);
      const decryptedStr = decrypted.toString(CryptoJS.enc.Utf8);
      
      // 尝试解析为JSON对象，如果失败则返回原始字符串
      try {
        return JSON.parse(decryptedStr);
      } catch {
        return decryptedStr;
      }
    } catch (error) {
      console.error('解密失败:', error);
      throw new Error('数据解密失败');
    }
  }

  /**
   * 加密用户敏感信息
   * @param {object} userData - 用户数据
   * @returns {object} - 加密后的用户数据
   */
  encryptUserData(userData) {
    const encryptedData = { ...userData };
    
    // 加密手机号
    if (encryptedData.phone) {
      encryptedData.phone = this.encrypt(encryptedData.phone);
    }
    
    // 加密地址信息
    if (encryptedData.address) {
      encryptedData.address = this.encrypt(encryptedData.address);
    }
    
    // 加密其他可能的敏感信息
    if (encryptedData.idCard) {
      encryptedData.idCard = this.encrypt(encryptedData.idCard);
    }
    
    if (encryptedData.bankCard) {
      encryptedData.bankCard = this.encrypt(encryptedData.bankCard);
    }
    
    return encryptedData;
  }

  /**
   * 解密用户敏感信息
   * @param {object} encryptedUserData - 加密的用户数据
   * @returns {object} - 解密后的用户数据
   */
  decryptUserData(encryptedUserData) {
    const decryptedData = { ...encryptedUserData };
    
    // 解密手机号
    if (decryptedData.phone) {
      decryptedData.phone = this.decrypt(decryptedData.phone);
    }
    
    // 解密地址信息
    if (decryptedData.address) {
      decryptedData.address = this.decrypt(decryptedData.address);
    }
    
    // 解密其他可能的敏感信息
    if (decryptedData.idCard) {
      decryptedData.idCard = this.decrypt(decryptedData.idCard);
    }
    
    if (decryptedData.bankCard) {
      decryptedData.bankCard = this.decrypt(decryptedData.bankCard);
    }
    
    return decryptedData;
  }
}

// 创建加密工具实例
const encryptionUtil = new DataEncryption();

module.exports = encryptionUtil;