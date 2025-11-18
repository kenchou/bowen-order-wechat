// utils/api.js
import { getToken } from './auth';

/**
 * 统一请求方法
 */
export async function request(options) {
  const { url, method = 'GET', data = {}, header = {} } = options;
  
  // 获取token
  const token = await getToken();
  
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${getBaseUrl()}${url}`,
      method: method,
      data: data,
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        ...header
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          reject(new Error(`请求失败: ${res.statusCode}`));
        }
      },
      fail: (err) => {
        console.error('请求失败:', err);
        reject(err);
      }
    });
  });
}

/**
 * 获取基础URL
 * 在实际项目中，这里应该从配置中获取
 */
function getBaseUrl() {
  // 从配置中获取基础URL，如果未设置则使用默认值
  const config = require('../config/index.js');
  return config.baseUrl || 'https://your-api-domain.com/api';
}