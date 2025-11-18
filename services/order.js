// services/order.js
import { request } from '../utils/api';

/**
 * 创建订单
 */
export async function createOrder(data) {
  try {
    const result = await request({
      url: '/createOrder',
      method: 'POST',
      data: data
    });
    return result;
  } catch (error) {
    console.error('创建订单失败:', error);
    throw error;
  }
}

/**
 * 获取订单列表
 */
export async function getOrderList(params = {}) {
  try {
    const result = await request({
      url: '/getOrderList',
      method: 'GET',
      data: params
    });
    return result;
  } catch (error) {
    console.error('获取订单列表失败:', error);
    throw error;
  }
}

/**
 * 获取订单详情
 */
export async function getOrderDetail(orderId) {
  try {
    const result = await request({
      url: '/getOrderDetail',
      method: 'GET',
      data: { orderId }
    });
    return result;
  } catch (error) {
    console.error('获取订单详情失败:', error);
    throw error;
  }
}

/**
 * 更新订单状态
 */
export async function updateOrderStatus(data) {
  try {
    const result = await request({
      url: '/updateOrderStatus',
      method: 'POST',
      data: data
    });
    return result;
  } catch (error) {
    console.error('更新订单状态失败:', error);
    throw error;
  }
}

/**
 * 添加物流信息
 */
export async function addLogisticsInfo(data) {
  try {
    const result = await request({
      url: '/addLogisticsInfo',
      method: 'POST',
      data: data
    });
    return result;
  } catch (error) {
    console.error('添加物流信息失败:', error);
    throw error;
  }
}