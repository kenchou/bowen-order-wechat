// services/product.js
const mockData = require('./cloudbaseMock/index');
const { SPU, SKU } = mockData;
const config = require('../config/index');
const spuStatus = require('../utils/spuStatus.js');

/**
 * 获取产品列表
 */
export async function getProductList(params = {}) {
  if (config.cloudbaseTemplateConfig.useMock) {
    // 使用mock数据
    const filteredProducts = SPU.filter(spu => spu.status === spuStatus.SPU_SELLING_STATUS);

    // 模拟分页参数 - 适配页面期望的参数名
    const { page = 1, limit = 10, keyword = '' } = params;
    // 如果有关键词搜索，则过滤名称包含关键词的产品
    const searchedProducts = keyword
      ? filteredProducts.filter(spu => spu.name.includes(keyword))
      : filteredProducts;

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    // 获取分页数据
    const paginatedProducts = searchedProducts.slice(startIndex, endIndex);

    // 模拟获取价格信息
    const productsWithPrice = await Promise.all(paginatedProducts.map(async (spu) => {
      // 为每个SPU获取最低价格的SKU
      const spuSkus = SKU.filter(sku => sku.spu._id === spu._id);
      if (spuSkus.length > 0) {
        const minPrice = Math.min(...spuSkus.map(sku => sku.price));
        return {
          ...spu,
          price: minPrice / 100, // 假设价格单位是分，转换为元
          minPrice: minPrice / 100
        };
      }
      return {
        ...spu,
        price: 0,
        minPrice: 0
      };
    }));

    // 返回页面期望的格式
    return {
      code: 0,
      message: 'success',
      data: {
        list: productsWithPrice,
        total: searchedProducts.length,
        page: page,
        limit: limit
      }
    };
  } else {
    // 如果不使用mock，则调用云开发接口（这里保持原有逻辑）
    console.error('请实现云开发接口调用逻辑');
    throw new Error('云开发接口调用逻辑未实现');
  }
}

/**
 * 获取产品详情
 */
export async function getProductDetail(productId) {
  if (config.cloudbaseTemplateConfig.useMock) {
    // 使用mock数据
    const product = SPU.find(spu => spu._id === productId);
    if (!product) {
      return {
        code: 404,
        message: `产品不存在: ${productId}`,
        data: null
      };
    }

    // 获取相关的SKU信息
    const skus = SKU.filter(sku => sku.spu._id === productId);

    // 计算价格信息
    let minPrice = 0;
    let maxPrice = 0;
    if (skus.length > 0) {
      const prices = skus.map(sku => sku.price);
      minPrice = Math.min(...prices) / 100;
      maxPrice = Math.max(...prices) / 100;
    }

    // 返回页面期望的格式
    return {
      code: 0,
      message: 'success',
      data: {
        product: {
          ...product,
          skus: skus,
          minPrice: minPrice,
          maxPrice: maxPrice,
          priceRange: minPrice === maxPrice ? `${minPrice}` : `${minPrice}-${maxPrice}`
        }
      }
    };
  } else {
    // 如果不使用mock，则调用云开发接口（这里保持原有逻辑）
    console.error('请实现云开发接口调用逻辑');
    throw new Error('云开发接口调用逻辑未实现');
  }
}