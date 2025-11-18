// pages/order/track/track.js
import { getOrderDetail } from '../../../services/order';

Page({
  /**
   * 页面的初始数据
   */
  data: {
    orderNo: '',
    orderDetail: {},
    searchHistory: [] // 搜索历史
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    // 从本地存储加载搜索历史
    const history = wx.getStorageSync('orderTrackHistory') || [];
    this.setData({
      searchHistory: history
    });
  },

  /**
   * 输入订单号
   */
  onOrderNoInput(e) {
    this.setData({
      orderNo: e.detail.value
    });
  },

  /**
   * 搜索订单
   */
  async searchOrder() {
    const orderNo = this.data.orderNo.trim();
    if (!orderNo) {
      wx.showToast({
        title: '请输入订单号',
        icon: 'none'
      });
      return;
    }

    try {
      wx.showLoading({
        title: '查询中...'
      });

      // 这里需要通过订单号获取订单ID，然后调用 getOrderDetail
      // 由于我们没有按订单号查询的API，这里我们假设有这样的API
      // 实际项目中需要后端提供按订单号查询的接口
      const orderDetail = await this.queryOrderByNo(orderNo);

      if (orderDetail) {
        this.setData({
          orderDetail: orderDetail
        });

        // 添加到搜索历史
        this.addToSearchHistory(orderNo);
      } else {
        wx.showToast({
          title: '未找到订单',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('查询订单失败:', error);
      wx.showToast({
        title: '查询失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 通过订单号查询订单
   * 注意：实际项目中需要后端提供按订单号查询的API
   */
  async queryOrderByNo(orderNo) {
    // 这是一个模拟实现
    // 在实际项目中，这里应该调用后端API
    // 例如：const result = await api.getOrderDetailByNo(orderNo);
    
    // 为演示目的，我们尝试从历史订单中查找
    // 实际应用中需要调用真实API
    try {
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // 模拟返回一个订单详情
      return {
        orderNo: orderNo,
        orderStatus: '已发货',
        productName: '高端办公椅',
        orderAmount: 1500.00,
        depositAmount: 450.00,
        balanceAmount: 1050.00,
        receiverName: '张三',
        receiverPhone: '13800138000',
        deliveryAddress: {
          province: '广东省',
          city: '深圳市',
          district: '南山区',
          address: '科技园南区高新南道'
        },
        logisticsInfo: {
          logisticsNo: 'SF1234567890',
          provider: '顺丰速运',
          currentStatus: '运输中',
          details: [
            {
              time: '2023-06-15 10:30:00',
              status: '已揽收',
              location: '北京转运中心'
            },
            {
              time: '2023-06-16 14:20:00',
              status: '运输中',
              location: '上海转运中心'
            },
            {
              time: '2023-06-17 09:15:00',
              status: '运输中',
              location: '深圳配送站'
            }
          ]
        },
        productThumbnail: 'https://via.placeholder.com/100x100'
      };
    } catch (error) {
      console.error('模拟查询失败:', error);
      return null;
    }
  },

  /**
   * 添加到搜索历史
   */
  addToSearchHistory(orderNo) {
    let history = [...this.data.searchHistory];
    
    // 移除已存在的记录
    history = history.filter(item => item !== orderNo);
    
    // 在开头添加新记录
    history.unshift(orderNo);
    
    // 只保留最近10条记录
    if (history.length > 10) {
      history = history.slice(0, 10);
    }
    
    this.setData({
      searchHistory: history
    });
    
    // 保存到本地存储
    wx.setStorageSync('orderTrackHistory', history);
  },

  /**
   * 使用搜索历史
   */
  useHistory(e) {
    const orderNo = e.currentTarget.dataset.orderNo;
    this.setData({
      orderNo: orderNo
    });
    this.searchOrder();
  },

  /**
   * 获取状态样式类
   */
  getStatusClass(status) {
    const classMap = {
      '待支付订金': 'pending-deposit',
      '已支付订金': 'paid-deposit',
      '生产中': 'in-production',
      '已发货': 'shipped',
      '已到货': 'arrived',
      '待付尾款': 'pending-balance',
      '已收尾款': 'paid-balance',
      '已完成': 'completed',
      '生产失败': 'production-failed'
    };
    
    return classMap[status] || '';
  },

  /**
   * 判断步骤是否已完成
   */
  isStepCompleted(status) {
    const statusOrder = [
      '待支付订金',
      '已支付订金', 
      '生产中',
      '已发货',
      '已到货',
      '待付尾款',
      '已完成'
    ];
    
    const currentStatus = this.data.orderDetail.orderStatus;
    const currentStatusIndex = statusOrder.indexOf(currentStatus);
    const stepIndex = statusOrder.indexOf(status);
    
    if (stepIndex === -1) return '';
    
    if (currentStatusIndex >= stepIndex) {
      // 步骤已完成
      return 'completed';
    } else {
      // 检查是否是当前步骤
      if (currentStatusIndex === stepIndex - 1) {
        return 'active';
      }
      return '';
    }
  }
});