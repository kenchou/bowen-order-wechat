// pages/order/detail/detail.js
import { getOrderDetail } from '../../../services/order';
import { payBalance } from '../../../services/payment';

Page({
  /**
   * 页面的初始数据
   */
  data: {
    orderId: '',
    orderDetail: {},
    statusDescription: '',
    actionButtons: [], // 根据订单状态显示的操作按钮
    showPayButton: false // 是否显示支付按钮
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    const orderId = options.orderId || '';
    if (orderId) {
      this.setData({
        orderId: orderId
      });
      this.loadOrderDetail();
    }
  },

  /**
   * 加载订单详情
   */
  async loadOrderDetail() {
    try {
      wx.showLoading({
        title: '加载中...'
      });

      const result = await getOrderDetail(this.data.orderId);
      
      if (result.code === 0) {
        const orderDetail = result.data;
        this.setData({
          orderDetail: orderDetail,
          statusDescription: this.getStatusDescription(orderDetail.orderStatus)
        });
        
        // 根据订单状态设置操作按钮
        this.updateActionButtons(orderDetail.orderStatus, orderDetail.paymentInfo);
      } else {
        wx.showToast({
          title: result.message || '获取订单详情失败',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('加载订单详情失败:', error);
      wx.showToast({
        title: '网络错误',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 获取状态描述
   */
  getStatusDescription(status) {
    const statusMap = {
      '待支付订金': '请尽快支付订金以确认订单',
      '已支付订金': '订单已确认，正在准备生产',
      '生产中': '产品正在制作中，请耐心等待',
      '已发货': '商品已发出，请注意查收',
      '已到货': '商品已到达，请及时支付尾款',
      '待付尾款': '货物已到达，请支付尾款',
      '已收尾款': '订单即将完成',
      '已完成': '订单已完成，感谢您的购买',
      '生产失败': '生产过程中出现问题，请联系客服'
    };
    
    return statusMap[status] || '订单状态';
  },

  /**
   * 更新操作按钮
   */
  updateActionButtons(orderStatus, paymentInfo) {
    let buttons = [];
    let showPayButton = false;

    // 获取用户角色信息以确定显示的按钮
    const userInfo = wx.getStorageSync('userInfo') || {};
    const userType = userInfo.userType || 'customer'; // 默认为普通客户

    switch (orderStatus) {
      case '待支付订金':
        // 对于客户，显示支付按钮；对于销售人员或工厂，可能显示其他操作
        if (userType === 'customer') {
          showPayButton = true;
        } else {
          // 销售人员或工厂可能需要其他操作
          buttons = [];
        }
        break;
      case '已到货':
      case '待付尾款':
        if (!paymentInfo.balancePaid && userType === 'customer') {
          // 对于待付尾款状态，客户显示支付按钮
          showPayButton = true;
        } else if (userType === 'salesperson') {
          // 销售人员可执行的操作
          buttons = [
            {
              text: '催收尾款',
              action: 'followUpPayment',
              type: 'primary'
            }
          ];
        } else {
          buttons = [];
        }
        break;
      case '生产失败':
        if (userType === 'salesperson') {
          buttons = [
            {
              text: '联系客户',
              action: 'contactCustomer',
              type: 'primary'
            },
            {
              text: '处理订单',
              action: 'handleOrder',
              type: 'secondary'
            }
          ];
        } else {
          buttons = [{
            text: '联系客服',
            action: 'contactService',
            type: 'secondary'
          }];
        }
        break;
      case '已支付订金':
        if (userType === 'factory') {
          buttons = [
            {
              text: '开始生产',
              action: 'startProduction',
              type: 'primary'
            }
          ];
        } else if (userType === 'salesperson') {
          buttons = [
            {
              text: '跟进订单',
              action: 'followOrder',
              type: 'secondary'
            }
          ];
        } else {
          buttons = [];
        }
        break;
      case '生产中':
        if (userType === 'factory') {
          buttons = [
            {
              text: '完成生产',
              action: 'completeProduction',
              type: 'primary'
            },
            {
              text: '生产失败',
              action: 'markAsFailed',
              type: 'secondary'
            }
          ];
        } else if (userType === 'salesperson') {
          buttons = [
            {
              text: '跟进生产',
              action: 'followProduction',
              type: 'secondary'
            }
          ];
        } else {
          buttons = [];
        }
        break;
      case '已发货':
        if (userType === 'salesperson') {
          buttons = [
            {
              text: '跟进物流',
              action: 'followLogistics',
              type: 'secondary'
            }
          ];
        } else {
          buttons = [];
        }
        break;
      default:
        // 其他状态下根据需要添加按钮
        break;
    }

    this.setData({
      actionButtons: buttons,
      showPayButton: showPayButton
    });
  },

  /**
   * 操作按钮点击事件
   */
  onActionButtonTap(e) {
    const action = e.currentTarget.dataset.action;
    
    switch (action) {
      case 'payBalance':
        this.handlePayBalance();
        break;
      case 'contactService':
        this.handleContactService();
        break;
      default:
        wx.showToast({
          title: '功能开发中',
          icon: 'none'
        });
        break;
    }
  },

  /**
   * 处理支付尾款
   */
  async handlePayBalance() {
    try {
      wx.showLoading({
        title: '处理中...'
      });

      // 调用云函数获取支付参数
      const result = await this.requestPayment('balance');

      if (result.code === 0 && result.data.paymentParams) {
        // 发起微信支付
        await this.initiatePayment(result.data.paymentParams);
      } else {
        wx.showToast({
          title: result.message || '支付请求失败',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('支付尾款失败:', error);
      wx.showToast({
        title: '网络错误',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 处理支付订金
   */
  async handlePayDeposit() {
    try {
      wx.showLoading({
        title: '处理中...'
      });

      // 调用云函数获取支付参数
      const result = await this.requestPayment('deposit');

      if (result.code === 0 && result.data.paymentParams) {
        // 发起微信支付
        await this.initiatePayment(result.data.paymentParams);
      } else {
        wx.showToast({
          title: result.message || '支付请求失败',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('支付订金失败:', error);
      wx.showToast({
        title: '网络错误',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 请求支付参数
   */
  async requestPayment(paymentType) {
    // 这里应该调用支付云函数
    // 由于我们没有实际的支付接口，使用模拟实现
    return new Promise((resolve) => {
      // 模拟API调用
      setTimeout(() => {
        resolve({
          code: 0,
          message: 'success',
          data: {
            paymentParams: {
              timeStamp: Math.floor(Date.now() / 1000).toString(),
              nonceStr: Math.random().toString(36).substring(2, 17),
              package: 'prepay_id=mock_prepay_id',
              signType: 'MD5',
              paySign: 'mock_signature'
            }
          }
        });
      }, 300);
    });
  },

  /**
   * 发起微信支付
   */
  initiatePayment(paymentParams) {
    return new Promise((resolve, reject) => {
      wx.requestPayment({
        timeStamp: paymentParams.timeStamp,
        nonceStr: paymentParams.nonceStr,
        package: paymentParams.package,
        signType: paymentParams.signType,
        paySign: paymentParams.paySign,
        success: (res) => {
          console.log('支付成功', res);
          wx.showToast({
            title: '支付成功',
            icon: 'success'
          });

          // 刷新订单详情
          this.loadOrderDetail();
          resolve(res);
        },
        fail: (err) => {
          console.error('支付失败', err);
          wx.showToast({
            title: '支付失败',
            icon: 'none'
          });
          reject(err);
        }
      });
    });
  },

  /**
   * 处理联系客服
   */
  handleContactService() {
    wx.showModal({
      title: '联系客服',
      content: '您可以拨打客服电话或发送邮件联系我们',
      confirmText: '拨打电话',
      cancelText: '稍后再说',
      success: (res) => {
        if (res.confirm) {
          // 拨打客服电话，这里使用示例电话号码
          wx.makePhoneCall({
            phoneNumber: '400-123-4567'
          });
        }
      }
    });
  },

  /**
   * 催收尾款
   */
  followUpPayment() {
    wx.showModal({
      title: '催收尾款',
      content: '是否确认催收尾款？系统将向客户发送付款提醒。',
      confirmText: '确认催收',
      cancelText: '取消',
      success: async (res) => {
        if (res.confirm) {
          try {
            wx.showLoading({
              title: '处理中...'
            });

            // 调用后端催收尾款的API
            // 这里应该调用通知客户的API
            console.log('向客户发送催收尾款通知');

            wx.showToast({
              title: '已发送催收通知',
              icon: 'success'
            });
          } catch (error) {
            console.error('催收尾款失败:', error);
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
   * 联系客户
   */
  contactCustomer() {
    wx.showModal({
      title: '联系客户',
      content: '您可以直接联系客户沟通生产失败的处理方案',
      confirmText: '拨打电话',
      cancelText: '发送消息',
      success: (res) => {
        if (res.confirm) {
          // 拨打客户电话
          wx.makePhoneCall({
            phoneNumber: this.data.orderDetail.receiverInfo.phone
          });
        } else {
          // 发送消息功能
          wx.showToast({
            title: '发送消息功能开发中',
            icon: 'none'
          });
        }
      }
    });
  },

  /**
   * 处理订单
   */
  handleOrder() {
    wx.showModal({
      title: '处理订单',
      content: '请选择处理方案',
      confirmText: '重新生产',
      cancelText: '取消订单',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '重新生产功能开发中',
            icon: 'none'
          });
        } else {
          wx.showToast({
            title: '取消订单功能开发中',
            icon: 'none'
          });
        }
      }
    });
  },

  /**
   * 开始生产
   */
  async startProduction() {
    wx.showModal({
      title: '确认开始生产',
      content: '确认要开始生产此订单吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            wx.showLoading({
              title: '处理中...'
            });

            // 调用更新订单状态的API
            const result = await this.updateOrderStatus('生产中');

            if (result.code === 0) {
              wx.showToast({
                title: '已开始生产',
                icon: 'success'
              });

              // 重新加载订单详情
              this.loadOrderDetail();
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
  async completeProduction() {
    wx.showModal({
      title: '确认完成生产',
      content: '确认此订单已生产完成吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            wx.showLoading({
              title: '处理中...'
            });

            // 调用更新订单状态的API
            const result = await this.updateOrderStatus('已发货');

            if (result.code === 0) {
              wx.showToast({
                title: '生产完成',
                icon: 'success'
              });

              // 重新加载订单详情
              this.loadOrderDetail();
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
  async markAsFailed() {
    wx.showModal({
      title: '确认生产失败',
      content: '确认此订单生产失败吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            wx.showLoading({
              title: '处理中...'
            });

            // 调用更新订单状态的API
            const result = await this.updateOrderStatus('生产失败');

            if (result.code === 0) {
              wx.showToast({
                title: '已标记为生产失败',
                icon: 'success'
              });

              // 重新加载订单详情
              this.loadOrderDetail();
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
   * 跟进订单
   */
  followOrder() {
    wx.showToast({
      title: '跟进订单功能开发中',
      icon: 'none'
    });
  },

  /**
   * 跟进生产
   */
  followProduction() {
    wx.showToast({
      title: '跟进生产功能开发中',
      icon: 'none'
    });
  },

  /**
   * 跟进物流
   */
  followLogistics() {
    wx.showToast({
      title: '跟进物流功能开发中',
      icon: 'none'
    });
  },

  /**
   * 更新订单状态
   */
  async updateOrderStatus(newStatus) {
    // 这里应该调用更新订单状态的API
    // 由于我们没有实际的API实现，使用模拟实现
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          code: 0,
          message: 'success',
          data: { status: newStatus }
        });
      }, 500);
    });
  },

  /**
   * 页面刷新
   */
  onPullDownRefresh() {
    this.loadOrderDetail();
    wx.stopPullDownRefresh();
  }
});