// config/index.js
const config = {
  // API基础URL
  baseUrl: 'https://your-api-domain.com/api',

  // 微信小程序AppID
  appId: 'your-app-id',

  // 云开发环境ID
  cloudEnv: 'your-env-id',

  // 超时时间（毫秒）
  timeout: 10000,

  // 版本信息
  version: '1.0.0',

  // 是否为调试模式
  debug: true,

  // 错误上报配置
  errorReporting: {
    enabled: true,
    url: 'https://your-error-logging-service.com/submit'
  },

  // 数据加密配置
  encryption: {
    enabled: true,
    algorithm: 'AES-256-CBC',
    key: 'your-default-encryption-key-here' // 小程序中无法使用环境变量
  },

  // 日志配置
  logging: {
    level: 'info', // debug, info, warn, error
    maxFileSize: '10MB',
    maxFiles: 5
  },

  // 支付相关配置
  payment: {
    mchId: 'your-merchant-id', // 小程序中无法使用环境变量
    key: 'your-payment-key',   // 小程序中无法使用环境变量
    notifyUrl: 'https://your-domain.com/api/payment/notify'
  },

  // 物流查询配置
  logistics: {
    apiKey: 'your-logistics-api-key', // 小程序中无法使用环境变量
    apiUrl: 'https://logistics-api.com/track'
  }
};

module.exports = config;