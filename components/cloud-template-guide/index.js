// 由于在订单管理系统中不需要云模板向导，我们简化这个组件
// 原有的 cloudbaseTemplateConfig 引用已移除以避免 process 错误

Component({
  properties: {
    show: {
      type: Boolean,
      value: false, // 默认不显示云模板向导
    },
    title: {
      type: String,
      value: '安装模板后端',
    },
    text: {
      type: String,
      value: '当前为前端模拟数据，如需使用模板后端，请打开下方链接，跟随指引进行安装',
    },
    url: {
      type: String,
      value:
        'https://tcb.cloud.tencent.com/cloud-template/detail?appName=electronic-business&from=wxide_tcb_shop',
    },
  },

  data: {
    dialogShow: false,
  },

  methods: {
    open() {
      this.setData({ dialogShow: true });
    },
    close() {
      this.setData({ dialogShow: false });
    },
    copy() {
      wx.setClipboardData({
        data: this.data.url,
      });
    },
  },
});
