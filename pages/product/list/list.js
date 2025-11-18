// pages/product/list/list.js
import { getProductList } from '../../../services/product';

Page({
  /**
   * 页面的初始数据
   */
  data: {
    productList: [],
    searchKeyword: '',
    page: 1,
    limit: 10,
    hasMore: true,
    loading: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.loadProductList();
  },

  /**
   * 搜索输入
   */
  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
    
    // 搜索延迟执行，避免频繁请求
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
    }
    
    this.searchTimer = setTimeout(() => {
      this.setData({
        page: 1,
        productList: []
      });
      this.loadProductList();
    }, 500);
  },

  /**
   * 加载产品列表
   */
  async loadProductList() {
    if (this.data.loading) return;
    
    try {
      this.setData({
        loading: true
      });
      
      wx.showLoading({
        title: '加载中...'
      });

      const params = {
        page: this.data.page,
        limit: this.data.limit,
        keyword: this.data.searchKeyword
      };

      const result = await getProductList(params);
      
      if (result.code === 0) {
        const newList = this.data.page === 1 ? result.data.list : [...this.data.productList, ...result.data.list];
        
        // 为每个产品计算订金金额
        const productList = newList.map(product => {
          return {
            ...product,
            depositAmount: (product.price * (product.depositRate || 0.3)).toFixed(2),
            salesCount: Math.floor(Math.random() * 100) // 模拟销量数据
          };
        });
        
        this.setData({
          productList: productList,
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
      this.setData({
        loading: false
      });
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
    if (this.data.hasMore && !this.data.loading) {
      this.setData({
        page: this.data.page + 1
      });
      this.loadProductList();
    }
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.setData({
      page: 1,
      productList: []
    });
    this.loadProductList();
    wx.stopPullDownRefresh();
  }
});