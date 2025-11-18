// config/index.js
const config = {
  // API基础URL - 注意：本项目主要使用云开发，此配置仅用于传统HTTP请求
  // 在实际部署时需要配置合法域名，但云开发接口无需此项
  baseUrl: 'https://your-api-domain.com/api',

  // 微信小程序AppID
  appId: 'wxccad75c52d0a358c', // 使用项目配置中的真实AppID

  // 云开发环境ID - 需要在微信开发者工具中配置
  cloudEnv: 'your-env-id', // 替换为您的真实云开发环境ID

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
    key: 'your-payment-key',   // 小序中无法使用环境变量
    notifyUrl: 'https://your-domain.com/api/payment/notify'
  },

  // 物流查询配置
  logistics: {
    apiKey: 'your-logistics-api-key', // 小序中无法使用环境变量
    apiUrl: 'https://logistics-api.com/track'
  }
};

// 云开发模板配置
const cloudbaseTemplateConfig = {
  // 是否使用mock数据，如果为true则使用本地模拟数据，否则使用真实数据库
  useMock: true, // 开发阶段建议设为true以使用mock数据
};

// 合并两个配置对象
module.exports = {
  ...config,
  cloudbaseTemplateConfig
};