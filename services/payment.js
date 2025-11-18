// services/payment.js
import { request } from '../utils/api';

/**
 * 支付尾款
 */
export async function payBalance(orderId) {
  try {
    const result = await request({
      url: '/payBalance',
      method: 'POST',
      data: { orderId }
    });
    return result;
  } catch (error) {
    console.error('支付尾款失败:', error);
    throw error;
  }
}

/**
 * 支付订金
 */
export async function payDeposit(orderId) {
  try {
    const result = await request({
      url: '/payDeposit', // 假设后端有此接口
      method: 'POST',
      data: { orderId }
    });
    return result;
  } catch (error) {
    console.error('支付订金失败:', error);
    throw error;
  }
}