// pages/order/create/create.js
import { getProductDetail } from '../../../services/product';
import { createOrder } from '../../../services/order';

Page({
  /**
   * 页面的初始数据
   */
  data: {
    productId: '',
    depositAmount: 0,
    product: {},
    
    // 收货信息
    receiverName: '',
    receiverPhone: '',
    deliveryAddress: {
      province: '',
      city: '',
      district: '',
      address: ''
    },
    remark: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    const productId = options.productId || '';
    const depositAmount = parseFloat(options.depositAmount) || 0;
    
    if (productId) {
      this.setData({
        productId,
        depositAmount
      });
      this.loadProductDetail();
    }
  },

  /**
   * 加载产品详情
   */
  async loadProductDetail() {
    try {
      const result = await getProductDetail(this.data.productId);
      
      if (result.code === 0) {
        this.setData({
          product: result.data.product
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
    }
  },

  /**
   * 收货人姓名输入
   */
  onReceiverNameInput(e) {
    this.setData({
      receiverName: e.detail.value
    });
  },

  /**
   * 收货人电话输入
   */
  onReceiverPhoneInput(e) {
    this.setData({
      receiverPhone: e.detail.value
    });
  },

  /**
   * 选择收货地址
   */
  selectAddress() {
    // 调用微信地址选择接口
    wx.chooseAddress({
      success: (res) => {
        this.setData({
          receiverName: res.userName,
          receiverPhone: res.telNumber,
          deliveryAddress: {
            province: res.provinceName,
            city: res.cityName,
            district: res.countyName,
            address: res.detailInfo
          }
        });
      },
      fail: (err) => {
        console.error('选择地址失败:', err);
        // 如果用户拒绝授权，则引导用户手动输入地址
        wx.showModal({
          title: '提示',
          content: '需要获取您的收货地址信息，请在设置中授权通讯地址',
          showCancel: true,
          confirmText: '去设置',
          success: (modalRes) => {
            if (modalRes.confirm) {
              wx.openSetting({
                success: (settingRes) => {
                  if (settingRes.authSetting['scope.address']) {
                    // 用户已授权，可以再次尝试获取地址
                  }
                }
              });
            }
          }
        });
      }
    });
  },

  /**
   * 备注输入
   */
  onRemarkInput(e) {
    this.setData({
      remark: e.detail.value
    });
  },

  /**
   * 确认下单
   */
  async confirmOrder() {
    // 验证输入信息
    if (!this.data.receiverName.trim()) {
      wx.showToast({
        title: '请输入收货人姓名',
        icon: 'none'
      });
      return;
    }
    
    if (!this.data.receiverPhone.trim()) {
      wx.showToast({
        title: '请输入收货人电话',
        icon: 'none'
      });
      return;
    }
    
    if (!this.verifyPhoneNumber(this.data.receiverPhone)) {
      wx.showToast({
        title: '请输入正确的手机号码',
        icon: 'none'
      });
      return;
    }
    
    if (!this.data.deliveryAddress.address) {
      wx.showToast({
        title: '请选择收货地址',
        icon: 'none'
      });
      return;
    }

    try {
      wx.showLoading({
        title: '创建订单中...'
      });

      // 准备订单参数
      const orderParams = {
        productId: this.data.productId,
        quantity: 1, // 默认数量为1
        receiverName: this.data.receiverName,
        receiverPhone: this.data.receiverPhone,
        deliveryAddress: this.data.deliveryAddress,
        remark: this.data.remark
      };

      // 创建订单
      const result = await createOrder(orderParams);
      
      if (result.code === 0) {
        wx.showToast({
          title: '订单创建成功',
          icon: 'success'
        });
        
        // 跳转到订单详情页
        wx.navigateTo({
          url: `/pages/order/detail/detail?orderId=${result.data.orderId}`
        });
      } else {
        wx.showToast({
          title: result.message || '创建订单失败',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('创建订单失败:', error);
      wx.showToast({
        title: '网络错误',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 验证手机号
   */
  verifyPhoneNumber(phone) {
    const regex = /^1[3-9]\d{9}$/;
    return regex.test(phone);
  }
});