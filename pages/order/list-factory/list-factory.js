// pages/order/list-factory/list-factory.js
import { getOrderList } from '../../../services/order';
import { ORDER_STATUS } from '../../../utils/constants';
import { updateOrderStatus } from '../../../services/order';

Page({
  /**
   * 页面的初始数据
   */
  data: {
    orderList: [],
    page: 1,
    limit: 10,
    hasMore: true
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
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

      // 工厂获取订单列表，可能需要特定的参数
      const params = {
        page: this.data.page,
        limit: this.data.limit,
        role: 'factory'
      };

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
   * 开始生产
   */
  async startProduction(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认开始生产',
      content: '确认要开始生产此订单吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            wx.showLoading({
              title: '处理中...'
            });

            const result = await updateOrderStatus({
              orderId,
              newStatus: ORDER_STATUS.IN_PRODUCTION,
              operatorType: 'factory',
              remark: '工厂开始生产'
            });

            if (result.code === 0) {
              wx.showToast({
                title: '生产开始',
                icon: 'success'
              });
              
              // 刷新订单列表
              this.setData({
                page: 1,
                orderList: []
              });
              this.loadOrderList();
            } else {
              wx.showToast({
                title: result.message || '操作失败',
                icon: 'none'
              });
            }
          } catch (error) {
            console.error('开始生产失败:', error);
            wx.showToast({
              title: '操作失败',
              icon: 'none'
            });
          } finally {
            wx.hideLoading();
          }
        }
      }
    });
  },

  /**
   * 完成生产
   */
  async completeProduction(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认完成生产',
      content: '确认已完成此订单的生产吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            wx.showLoading({
              title: '处理中...'
            });

            const result = await updateOrderStatus({
              orderId,
              newStatus: ORDER_STATUS.SHIPPED, // 完成生产后通常是已发货状态
              operatorType: 'factory',
              remark: '工厂完成生产'
            });

            if (result.code === 0) {
              wx.showToast({
                title: '生产完成',
                icon: 'success'
              });
              
              // 刷新订单列表
              this.setData({
                page: 1,
                orderList: []
              });
              this.loadOrderList();
            } else {
              wx.showToast({
                title: result.message || '操作失败',
                icon: 'none'
              });
            }
          } catch (error) {
            console.error('完成生产失败:', error);
            wx.showToast({
              title: '操作失败',
              icon: 'none'
            });
          } finally {
            wx.hideLoading();
          }
        }
      }
    });
  },

  /**
   * 标记为生产失败
   */
  async markAsFailed(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认生产失败',
      content: '确认此订单生产失败吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            wx.showLoading({
              title: '处理中...'
            });

            const result = await updateOrderStatus({
              orderId,
              newStatus: ORDER_STATUS.PRODUCTION_FAILED,
              operatorType: 'factory',
              remark: '工厂标记为生产失败'
            });

            if (result.code === 0) {
              wx.showToast({
                title: '已标记为生产失败',
                icon: 'success'
              });
              
              // 刷新订单列表
              this.setData({
                page: 1,
                orderList: []
              });
              this.loadOrderList();
            } else {
              wx.showToast({
                title: result.message || '操作失败',
                icon: 'none'
              });
            }
          } catch (error) {
            console.error('标记生产失败失败:', error);
            wx.showToast({
              title: '操作失败',
              icon: 'none'
            });
          } finally {
            wx.hideLoading();
          }
        }
      }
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