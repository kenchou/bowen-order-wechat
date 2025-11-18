// pages/product/detail/detail.js
import { getProductDetail } from '../../../services/product';

Page({
  /**
   * 页面的初始数据
   */
  data: {
    productId: '',
    product: {},
    depositAmount: 0,
    depositRate: 0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    const productId = options.productId || '';
    if (productId) {
      this.setData({
        productId: productId
      });
      this.loadProductDetail();
    }
  },

  /**
   * 加载产品详情
   */
  async loadProductDetail() {
    try {
      wx.showLoading({
        title: '加载中...'
      });

      const result = await getProductDetail(this.data.productId);
      
      if (result.code === 0) {
        const product = result.data.product;
        const depositAmount = product.price * product.depositRate;
        
        this.setData({
          product: product,
          depositAmount: depositAmount,
          depositRate: product.depositRate
        });
      } else {
        wx.showToast({
          title: result.message || '获取产品详情失败',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('加载产品详情失败:', error);
      wx.showToast({
        title: '网络错误',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 创建订单
   */
  createOrder() {
    if (!this.data.productId) {
      wx.showToast({
        title: '产品信息错误',
        icon: 'none'
      });
      return;
    }

    wx.navigateTo({
      url: `/pages/order/create/create?productId=${this.data.productId}&depositAmount=${this.data.depositAmount}`
    });
  },

  /**
   * 图片加载完成
   */
  onImageLoad(e) {
    // 图片加载完成后可执行一些操作
    console.log('图片加载完成', e);
  }
});