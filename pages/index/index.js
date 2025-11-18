// pages/index/index.js
import { getProductList } from '../../services/product';

Page({
  /**
   * 页面的初始数据
   */
  data: {
    productList: [],
    page: 1,
    limit: 10,
    hasMore: true
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.loadProductList();
  },

  /**
   * 加载产品列表
   */
  async loadProductList() {
    try {
      wx.showLoading({
        title: '加载中...'
      });

      const params = {
        page: this.data.page,
        limit: this.data.limit
      };

      const result = await getProductList(params);
      
      if (result.code === 0) {
        const newList = this.data.page === 1 ? result.data.list : [...this.data.productList, ...result.data.list];
        this.setData({
          productList: newList,
          hasMore: result.data.list.length === this.data.limit
        });
      } else {
        wx.showToast({
          title: result.message || '获取产品列表失败',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('加载产品列表失败:', error);
      wx.showToast({
        title: '网络错误',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 跳转到产品详情页
   */
  goToProductDetail(e) {
    const productId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/product/detail/detail?productId=${productId}`
    });
  },

  /**
   * 页面上拉触底事件
   */
  onReachBottom() {
    if (this.data.hasMore) {
      this.setData({
        page: this.data.page + 1
      });
      this.loadProductList();
    }
  }
});