// pages/profile/profile.js
import { checkLoginStatus, clearLoginInfo } from '../../utils/auth';

Page({
  /**
   * 页面的初始数据
   */
  data: {
    isLogin: false,
    userInfo: {
      nickname: '',
      avatarUrl: '/images/default-avatar.png',
      userType: ''
    },
    orderStats: {
      all: 0,
      pendingDeposit: 0,
      pendingBalance: 0,
      shipped: 0
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.checkLoginStatus();
    this.loadUserInfo();
    this.loadOrderStats();
  },

  /**
   * 检查登录状态
   */
  checkLoginStatus() {
    const isLogin = checkLoginStatus();
    this.setData({
      isLogin: isLogin
    });
  },

  /**
   * 加载用户信息
   */
  loadUserInfo() {
    if (this.data.isLogin) {
      const userInfo = wx.getStorageSync('userInfo') || {};
      this.setData({
        userInfo: {
          ...this.data.userInfo,
          ...userInfo
        }
      });
    }
  },

  /**
   * 加载订单统计
   */
  loadOrderStats() {
    // 这里应该调用后端API获取订单统计信息
    // 为了演示，我们使用模拟数据
    this.setData({
      orderStats: {
        all: 5,
        pendingDeposit: 1,
        pendingBalance: 2,
        shipped: 1
      }
    });
  },

  /**
   * 获取用户类型文本
   */
  getUserTypeText(userType) {
    const typeMap = {
      customer: '客户',
      salesperson: '销售人员',
      factory: '工厂'
    };
    
    return typeMap[userType] || '';
  },

  /**
   * 跳转到用户信息页
   */
  goToUserInfo() {
    if (this.data.isLogin) {
      wx.navigateTo({
        url: '/pages/usercenter/person-info/index'
      });
    } else {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
    }
  },

  /**
   * 跳转到订单列表
   */
  goToOrderList(e) {
    const status = e.currentTarget.dataset.status;
    let url = '/pages/order/list/list';
    
    if (status !== undefined) {
      url += `?status=${status}`;
    }
    
    if (this.data.isLogin) {
      wx.navigateTo({
        url: url
      });
    } else {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
    }
  },

  /**
   * 跳转到指定页面
   */
  goToPage(e) {
    const page = e.currentTarget.dataset.page;
    let url = '';
    
    switch (page) {
      case 'address':
        url = '/pages/usercenter/address/list/index';
        break;
      case 'settings':
        url = '/pages/usercenter/settings/index';
        break;
      case 'about':
        url = '/pages/about/about';
        break;
      default:
        wx.showToast({
          title: '页面开发中',
          icon: 'none'
        });
        return;
    }
    
    if (this.data.isLogin) {
      wx.navigateTo({
        url: url
      });
    } else {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
    }
  },

  /**
   * 处理登录
   */
  handleLogin() {
    wx.navigateTo({
      url: '/pages/auth/login/login'
    });
  },

  /**
   * 处理退出登录
   */
  handleLogout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          clearLoginInfo();
          this.setData({
            isLogin: false,
            userInfo: {
              nickname: '',
              avatarUrl: '/images/default-avatar.png',
              userType: ''
            }
          });
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * 页面显示
   */
  onShow: function () {
    this.checkLoginStatus();
    this.loadUserInfo();
  }
});