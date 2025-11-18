// services/product.js
import { request } from '../utils/api';

/**
 * 获取产品列表
 */
export async function getProductList(params = {}) {
  try {
    const result = await request({
      url: '/getProductList',
      method: 'GET',
      data: params
    });
    return result;
  } catch (error) {
    console.error('获取产品列表失败:', error);
    throw error;
  }
}

/**
 * 获取产品详情
 */
export async function getProductDetail(productId) {
  try {
    const result = await request({
      url: '/getProductDetail',
      method: 'GET',
      data: { productId }
    });
    return result;
  } catch (error) {
    console.error('获取产品详情失败:', error);
    throw error;
  }
}