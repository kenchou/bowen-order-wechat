# Data Model for 订单管理系统

## 实体关系图 (ERD)

```
[用户] 1----* [订单]
[销售人员] 1----* [订单]  
[工厂] 1----* [订单]
[产品] 1----* [订单详情]
[订单] 1----* [订单详情]
[订单] 1----* [物流信息]
[订单] 1----* [支付记录]
```

## 实体定义

### 用户 (User)
- userId (string, 主键): 微信用户唯一标识
- openid (string): 微信OpenID
- unionid (string): 微信UnionID
- nickname (string): 用户昵称
- avatarUrl (string): 头像URL
- phone (string): 手机号
- createTime (timestamp): 创建时间
- lastLoginTime (timestamp): 最后登录时间
- userType (enum: customer/salesperson/factory): 用户类型
- salespersonId (string, 外键): 关联的销售人员ID（如果是客户）
- factoryId (string, 外键): 关联的工厂ID（如果是销售人员/客户）

### 产品 (Product)
- productId (string, 主键): 产品唯一标识
- productName (string): 产品名称
- productDesc (string): 产品描述
- price (number): 价格
- depositRate (number): 订金比例（0-1）
- thumbnailUrl (string): 缩略图URL
- detailImages (array<string>): 详细图片列表
- status (enum: active/inactive): 产品状态
- createTime (timestamp): 创建时间
- updateTime (timestamp): 更新时间
- stockQuantity (number): 库存数量

### 订单 (Order)
- orderId (string, 主键): 订单唯一标识
- userId (string, 外键): 用户ID
- productId (string, 外键): 产品ID
- salespersonId (string, 外键): 销售人员ID
- factoryId (string, 外键): 工厂ID
- orderStatus (enum: 待支付订金/已支付订金/生产中/已发货/已到货/待付尾款/已收尾款/已完成/生产失败): 订单状态
- orderAmount (number): 订单总金额
- depositAmount (number): 订金金额
- balanceAmount (number): 尾款金额
- receiverName (string): 收货人姓名
- receiverPhone (string): 收货人电话
- deliveryAddress (object): 收货地址对象
  - province (string): 省份
  - city (string): 城市
  - district (string): 区县
  - address (string): 详细地址
- remark (string): 用户备注
- createTime (timestamp): 创建时间
- updateTime (timestamp): 更新时间
- payDepositTime (timestamp): 支付订金时间
- payBalanceTime (timestamp): 支付尾款时间
- productionStartTime (timestamp): 生产开始时间
- shippedTime (timestamp): 发货时间
- arrivedTime (timestamp): 到货时间
- completedTime (timestamp): 完成时间

### 订单详情 (OrderDetail)
- orderDetailId (string, 主键): 订单详情唯一标识
- orderId (string, 外键): 订单ID
- productId (string, 外键): 产品ID
- quantity (number): 数量
- unitPrice (number): 单价
- subtotal (number): 小计

### 物流信息 (LogisticsInfo)
- logisticsId (string, 主键): 物流信息唯一标识
- orderId (string, 外键): 订单ID
- logisticsNo (string): 物流编号
- logisticsProvider (string): 物流公司
- currentStatus (string): 当前状态
- queryTime (timestamp): 查询时间
- logisticsDetails (array<object>): 物流详情数组
  - time (string): 时间
  - status (string): 状态描述
  - location (string): 位置

### 支付记录 (PaymentRecord)
- paymentId (string, 主键): 支付记录唯一标识
- orderId (string, 外键): 订单ID
- userId (string, 外键): 用户ID
- paymentType (enum: deposit/balance): 支付类型（订金/尾款）
- amount (number): 支付金额
- paymentMethod (string): 支付方式
- transactionId (string): 交易流水号
- paymentStatus (enum: pending/paid/failed/refunded): 支付状态
- createTime (timestamp): 创建时间
- paidTime (timestamp): 支付时间

### 操作日志 (OperationLog)
- logId (string, 主键): 日志唯一标识
- operatorId (string): 操作员ID
- operationType (string): 操作类型
- targetId (string): 操作目标ID（如订单ID）
- targetType (string): 操作目标类型
- operationData (object): 操作数据详情
- timestamp (timestamp): 操作时间
- ipAddress (string): IP地址

## 索引设计

### 订单表索引
- orderId (主索引)
- userId (辅助索引) - 用于快速查询用户订单
- salespersonId (辅助索引) - 用于销售人员查看订单
- factoryId (辅助索引) - 用于工厂查看订单
- orderStatus (辅助索引) - 用于按状态查询订单
- createTime (辅助索引) - 用于按时间排序

### 用户表索引
- userId (主索引)
- openid (唯一索引)
- phone (唯一索引)

### 物流信息表索引
- logisticsNo (辅助索引) - 用于按物流号查询
- orderId (辅助索引) - 用于关联订单查询

## 验证规则

### 订单验证
- 订单金额 = 订金金额 + 尾款金额
- 订单状态流转必须符合预定义的转换规则
- 收货地址信息不能为空

### 支付验证
- 支付金额不能超过订单金额
- 支付状态变更必须符合业务逻辑

### 用户验证
- 手机号格式验证
- 必须是有效的微信用户

## 状态转换规则

### 订单状态流转
```
待支付订金 -> 已支付订金 -> 生产中 -> 已发货 -> 已到货 -> 待付尾款 -> 已收尾款 -> 已完成
                                    -> 生产失败(异常路径)
```

### 状态转换条件
- `待支付订金 -> 已支付订金`: 用户成功支付订金
- `已支付订金 -> 生产中`: 工厂确认订单并开始生产
- `生产中 -> 已发货`: 工厂录入物流信息
- `已发货 -> 已到货`: 系统通过物流API检测到已签收
- `已到货 -> 待付尾款`: 系统自动更新状态并通知销售人员
- `待付尾款 -> 已收尾款`: 用户支付尾款
- `已收尾款 -> 已完成`: 订单完成确认
- `生产中 -> 生产失败`: 工厂标记订单为生产失败