// utils/auth.js

/**
 * 获取用户token
 */
export async function getToken() {
  return new Promise((resolve) => {
    const token = wx.getStorageSync('token');
    if (token) {
      resolve(token);
    } else {
      // 如果没有token，尝试登录获取
      login()
        .then(res => {
          if (res.code === 0) {
            wx.setStorageSync('token', res.data.token);
            resolve(res.data.token);
          } else {
            resolve(null);
          }
        })
        .catch(() => {
          resolve(null);
        });
    }
  });
}

/**
 * 微信登录
 */
export async function login() {
  return new Promise((resolve, reject) => {
    // 获取微信登录code
    wx.login({
      success: async (loginRes) => {
        if (loginRes.code) {
          // 使用code进行登录
          try {
            const result = await requestLogin(loginRes.code);
            resolve(result);
          } catch (error) {
            reject(error);
          }
        } else {
          reject(new Error('获取微信登录code失败'));
        }
      },
      fail: (error) => {
        reject(error);
      }
    });
  });
}

/**
 * 请求登录接口
 */
async function requestLogin(code) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${getBaseUrl()}/login`,
      method: 'POST',
      data: { code },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          reject(new Error(`登录请求失败: ${res.statusCode}`));
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}

/**
 * 获取基础URL
 */
function getBaseUrl() {
  const config = require('../config/index.js');
  return config.baseUrl || 'https://your-api-domain.com/api';
}

/**
 * 检查登录状态
 */
export function checkLoginStatus() {
  const token = wx.getStorageSync('token');
  return !!token;
}

/**
 * 清除登录信息
 */
export function clearLoginInfo() {
  wx.removeStorageSync('token');
  wx.removeStorageSync('userInfo');
}