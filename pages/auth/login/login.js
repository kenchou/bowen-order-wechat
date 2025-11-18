// pages/auth/login/login.js
import { login } from '../../../utils/auth';

Page({
  /**
   * 页面的初始数据
   */
  data: {},

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {},

  /**
   * 获取用户信息
   */
  async onGetUserInfo(e) {
    if (e.detail.errMsg === 'getUserInfo:ok') {
      try {
        wx.showLoading({
          title: '登录中...'
        });

        // 调用登录函数
        const result = await login();
        
        if (result.code === 0) {
          wx.showToast({
            title: '登录成功',
            icon: 'success'
          });
          
          // 登录成功后跳转到首页
          setTimeout(() => {
            wx.switchTab({
              url: '/pages/index/index'
            });
          }, 1500);
        } else {
          wx.showToast({
            title: result.message || '登录失败',
            icon: 'none'
          });
        }
      } catch (error) {
        console.error('登录失败:', error);
        wx.showToast({
          title: '登录失败',
          icon: 'none'
        });
      } finally {
        wx.hideLoading();
      }
    } else {
      wx.showToast({
        title: '需要授权才能登录',
        icon: 'none'
      });
    }
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {},

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {},

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {}
});