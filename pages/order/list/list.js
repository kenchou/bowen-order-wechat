// pages/order/list/list.js
import { getOrderList } from '../../../services/order';
import { ORDER_STATUS } from '../../../utils/constants';

Page({
  /**
   * 页面的初始数据
   */
  data: {
    tabs: ['全部', '待支付', '已支付', '待发货', '待收货', '待付款'],
    activeTab: 0,
    orderList: [],
    page: 1,
    limit: 10,
    hasMore: true,
    statusMap: {
      0: null, // 全部订单
      1: [ORDER_STATUS.PENDING_DEPOSIT], // 待支付
      2: [ORDER_STATUS.PAID_DEPOSIT, ORDER_STATUS.IN_PRODUCTION], // 已支付
      3: [ORDER_STATUS.SHIPPED], // 待发货实际上应该是待收货，这里修正
      4: [ORDER_STATUS.ARRIVED], // 待收货
      5: [ORDER_STATUS.PENDING_BALANCE] // 待付款
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.loadOrderList();
  },

  /**
   * 切换标签
   */
  switchTab(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      activeTab: parseInt(index),
      page: 1,
      orderList: []
    });
    this.loadOrderList();
  },

  /**
   * 加载订单列表
   */
  async loadOrderList() {
    try {
      wx.showLoading({
        title: '加载中...'
      });

      const statusList = this.data.statusMap[this.data.activeTab];
      const params = {
        page: this.data.page,
        limit: this.data.limit
      };

      // 如果不是全部订单，则添加状态筛选
      if (statusList && statusList.length > 0) {
        params.status = statusList.join(',');
      }

      const result = await getOrderList(params);

      if (result.code === 0) {
        const newList = this.data.page === 1 ? result.data.list : [...this.data.orderList, ...result.data.list];
        this.setData({
          orderList: newList,
          hasMore: result.data.list.length === this.data.limit
        });
      } else {
        wx.showToast({
          title: result.message || '获取订单列表失败',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('加载订单列表失败:', error);
      wx.showToast({
        title: '网络错误',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 跳转到订单详情
   */
  goToOrderDetail(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/order/detail/detail?orderId=${orderId}`
    });
  },

  /**
   * 获取状态样式类
   */
  getStatusClass(status) {
    const classMap = {
      [ORDER_STATUS.PENDING_DEPOSIT]: 'pending-deposit',
      [ORDER_STATUS.PAID_DEPOSIT]: 'paid-deposit',
      [ORDER_STATUS.IN_PRODUCTION]: 'in-production',
      [ORDER_STATUS.SHIPPED]: 'shipped',
      [ORDER_STATUS.ARRIVED]: 'arrived',
      [ORDER_STATUS.PENDING_BALANCE]: 'pending-balance',
      [ORDER_STATUS.PAID_BALANCE]: 'paid-balance',
      [ORDER_STATUS.COMPLETED]: 'completed',
      [ORDER_STATUS.PRODUCTION_FAILED]: 'production-failed'
    };
    
    return classMap[status] || '';
  },

  /**
   * 处理支付订金
   */
  handlePayDeposit(e) {
    const orderId = e.currentTarget.dataset.id;
    console.log('支付订金订单ID:', orderId);
    // 调用支付订金接口
    wx.showToast({
      title: '支付功能开发中',
      icon: 'none'
    });
  },

  /**
   * 处理支付尾款
   */
  handlePayBalance(e) {
    const orderId = e.currentTarget.dataset.id;
    console.log('支付尾款订单ID:', orderId);
    // 调用支付尾款接口
    wx.navigateTo({
      url: `/pages/order/detail/detail?orderId=${orderId}`
    });
  },

  /**
   * 查看物流
   */
  checkLogistics(e) {
    const orderId = e.currentTarget.dataset.id;
    console.log('查看物流订单ID:', orderId);
    wx.showToast({
      title: '查看物流功能开发中',
      icon: 'none'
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
      this.loadOrderList();
    }
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.setData({
      page: 1,
      orderList: []
    });
    this.loadOrderList();
    wx.stopPullDownRefresh();
  }
});