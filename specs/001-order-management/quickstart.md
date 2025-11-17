# Quickstart Guide for 订单管理系统

## 环境准备

### 微信开发者工具
1. 下载并安装最新版[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 登录微信开发者账号
3. 导入项目根目录作为小程序项目

### 项目依赖
```bash
# 安装项目依赖（如有）
npm install
```

### 云开发环境准备
1. 在微信开发者工具中开通云开发服务
2. 创建云开发环境（推荐创建test和prod两个环境）
3. 在项目根目录创建`cloudfunctions`文件夹

## 项目结构说明

```
bowen-order/
├── app.js          # 小程序入口文件
├── app.json        # 小程序全局配置
├── app.wxss        # 小程序全局样式
├── pages/          # 小程序页面
│   ├── index/      # 首页
│   ├── order/      # 订单相关页面
│   ├── product/    # 产品相关页面
│   └── profile/    # 个人中心
├── components/     # 自定义组件
├── utils/          # 工具类
├── styles/         # 样式文件
├── cloudfunctions/ # 云函数
└── config/         # 配置文件
```

## 云函数开发

### 云函数列表
- `login` - 用户登录处理
- `placeOrder` - 创建订单
- `updateOrderStatus` - 更新订单状态
- `queryLogistics` - 查询物流信息
- `notifySales` - 通知销售人员

### 云函数开发步骤
1. 在`cloudfunctions`目录下创建对应的函数目录
2. 初始化云函数：
```bash
cd cloudfunctions/[function-name]
npm init
npm install wx-server-sdk
```
3. 编写函数逻辑
4. 在微信开发者工具中上传并部署

## 数据库集合设计

### 集合列表
- `users` - 用户信息
- `products` - 产品信息
- `orders` - 订单信息
- `logistics` - 物流信息
- `payments` - 支付记录
- `operationLogs` - 操作日志

### 安全规则配置
在云开发控制台配置以下安全规则：

**orders集合安全规则**：
```javascript
{
  "read": "auth != null",
  "write": "auth != null && (
    resource.userInfo.openId == auth.openId ||  // 用户只能操作自己的订单
    resource.salespersonId == auth.openId ||     // 销售人员只能查看自己负责的订单
    resource.factoryId == auth.openId            // 工厂只能查看自己负责的订单
  )"
}
```

## 开发步骤

### 1. 用户认证模块
1. 实现微信授权登录功能
2. 获取用户openId并保存到本地存储
3. 在全局app.js中维护登录状态

### 2. 产品展示模块
1. 创建产品列表页面
2. 实现产品详情页面
3. 添加加入购物车/立即购买功能

### 3. 订单管理模块
1. 实现创建订单功能
2. 实现订单状态跟踪
3. 添加支付功能（订金/尾款）

### 4. 角色权限控制
1. 根据用户类型展示不同功能
2. 实现销售人员管理订单功能
3. 实现工厂处理订单功能

## API接口规范

### 统一返回格式
```javascript
{
  "code": 0,        // 0表示成功，其他为错误码
  "message": "",    // 返回信息
  "data": {},       // 返回数据
  "timestamp": 0    // 时间戳
}
```

### 常用错误码
- 0: 成功
- 1: 未知错误
- 1001: 参数错误
- 1002: 权限不足
- 1003: 资源不存在
- 1004: 重复操作

## 测试环境配置

### 环境变量
在`config/env.js`中配置：
```javascript
const isTest = false; // 是否测试环境

module.exports = {
  env: isTest ? 'test' : 'release',
  apiUrl: isTest ? 'https://test.api.com' : 'https://api.com',
  // 其他环境相关配置
};
```

## 部署指南

### 1. 代码上传
1. 在微信开发者工具中点击"上传"
2. 填写版本号和项目备注

### 2. 版本发布
1. 在微信公众平台管理后台提交审核
2. 审核通过后发布上线

## 常见问题

### 云函数调用失败
- 检查云环境是否正确配置
- 确认云函数已部署

### 权限控制问题
- 检查数据库安全规则是否正确配置
- 确认用户角色信息是否正确保存

### 物流查询失败
- 检查物流API提供商配置
- 确认API密钥有效性

## 性能优化建议

1. 合理使用缓存减少云函数调用
2. 优化数据库查询，添加必要索引
3. 使用分包加载减少主包体积
4. 图片懒加载优化页面渲染性能