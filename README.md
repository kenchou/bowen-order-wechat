# 订单管理系统

## 项目概述

订单管理系统是一个微信小程序，主要功能包括：

- 用户浏览产品、下单支付订金
- 销售人员管理订单、跟踪状态、催收尾款
- 工厂处理订单、发货

## 项目结构

```
┌── app.js                 # 小程序入口文件
├── app.json              # 小程序全局配置
├── app.wxss              # 小程序全局样式
├── pages/                # 页面文件夹
│   ├── index/            # 首页-产品列表
│   ├── order/            # 订单相关页面
│   │   ├── list/         # 订单列表
│   │   ├── detail/       # 订单详情
│   │   └── create/       # 创建订单
│   ├── product/          # 产品相关页面
│   │   ├── list/         # 产品列表
│   │   └── detail/       # 产品详情
│   ├── profile/          # 个人中心
│   └── auth/             # 授权登录
├── components/           # 自定义组件
│   ├── order-card/       # 订单卡片组件
│   ├── product-item/     # 产品项组件
│   └── status-bar/       # 状态栏组件
├── services/             # 服务层
│   ├── order.js          # 订单服务
│   ├── product.js        # 产品服务
│   └── payment.js        # 支付服务
├── utils/                # 工具类和公共函数
│   ├── api.js            # API请求封装
│   ├── auth.js           # 授权相关功能
│   ├── util.js           # 通用工具函数
│   ├── constants.js      # 常量定义
│   ├── encryption.js     # 数据加密工具
│   └── ...
├── cloudfunctions/       # 云函数目录
│   ├── login/            # 登录云函数
│   ├── placeOrder/       # 下单云函数
│   ├── updateOrderStatus/ # 更新订单状态云函数
│   ├── queryLogistics/   # 查询物流云函数
│   ├── notifySales/      # 通知销售人员云函数
│   └── ...
├── model/                # 数据模型
│   ├── UserModel.js      # 用户模型
│   ├── ProductModel.js   # 产品模型
│   ├── OrderModel.js     # 订单模型
│   ├── LogisticsInfoModel.js # 物流信息模型
│   └── PaymentRecordModel.js # 支付记录模型
├── config/               # 配置文件
│   └── index.js          # 配置文件
├── style/                # 样式文件
│   └── variables.wxss    # 变量定义
└── specs/                # 规范文档
    └── 001-order-management/ # 订单管理功能
        ├── spec.md       # 功能规范
        ├── plan.md       # 实现计划
        ├── tasks.md      # 任务清单
        └── ...
```

## 技术栈

- 微信小程序框架 (JavaScript/TypeScript)
- 微信云开发
- 云数据库
- 云函数
- 云存储

## 环境配置

1. 安装微信开发者工具
2. 配置小程序AppID
3. 初始化云开发环境

## 开发规范

- 代码可读性第一
- 中文为项目官方语言
- 小程序兼容性优先
- 数据安全与隐私保护

## API接口

请参考 `specs/001-order-management/contracts/api-contract.md`

## 部署说明

1. 在微信开发者工具中上传代码
2. 在微信公众平台进行发布审核

## 维护说明

- 日志记录：所有关键操作都会记录日志
- 数据备份：每日增量备份，每周全量备份
- 安全措施：敏感信息加密存储，权限控制验证