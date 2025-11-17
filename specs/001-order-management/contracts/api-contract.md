# API Contracts for 订单管理系统

## 订单相关API

### 1. 创建订单
- **Endpoint**: `POST /createOrder`
- **Description**: 用户创建新订单，支付订金
- **Request**:
  ```json
  {
    "productId": "string",
    "quantity": "number",
    "receiverName": "string",
    "receiverPhone": "string",
    "deliveryAddress": {
      "province": "string",
      "city": "string", 
      "district": "string",
      "address": "string"
    },
    "remark": "string"
  }
  ```
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success",
    "data": {
      "orderId": "string",
      "orderNo": "string",
      "depositAmount": "number",
      "payUrl": "string"
    }
  }
  ```
- **Auth**: 需要用户登录
- **Validation**: 
  - productId必须存在
  - 收货信息不能为空
  - 产品必须有库存

### 2. 获取订单列表
- **Endpoint**: `GET /getOrderList`
- **Description**: 根据用户角色获取不同类型的订单列表
- **Query Params**:
  - `status`: 订单状态筛选
  - `page`: 页码
  - `limit`: 每页数量
  - `role`: 角色类型 (customer/salesperson/factory)
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success", 
    "data": {
      "total": "number",
      "list": [
        {
          "orderId": "string",
          "orderNo": "string",
          "productName": "string",
          "orderStatus": "string",
          "orderAmount": "number",
          "createTime": "timestamp",
          "logisticsNo": "string"
        }
      ]
    }
  }
  ```
- **Auth**: 需要登录

### 3. 获取订单详情
- **Endpoint**: `GET /getOrderDetail`
- **Description**: 获取指定订单的详细信息
- **Query Params**:
  - `orderId`: 订单ID
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success",
    "data": {
      "orderId": "string",
      "orderNo": "string", 
      "orderStatus": "string",
      "orderAmount": "number",
      "depositAmount": "number",
      "balanceAmount": "number",
      "orderItems": [
        {
          "productId": "string",
          "productName": "string",
          "quantity": "number",
          "unitPrice": "number"
        }
      ],
      "customerInfo": {
        "nickname": "string",
        "avatarUrl": "string"
      },
      "receiverInfo": {
        "name": "string",
        "phone": "string",
        "address": "string"
      },
      "logisticsInfo": {
        "logisticsNo": "string",
        "provider": "string",
        "status": "string",
        "details": []
      },
      "paymentInfo": {
        "depositPaid": "boolean",
        "balancePaid": "boolean",
        "payTime": "timestamp"
      }
    }
  }
  ```
- **Auth**: 客户只能查看自己的订单，销售人员可查看负责的订单

### 4. 更新订单状态
- **Endpoint**: `POST /updateOrderStatus`
- **Description**: 由工厂或销售人员更新订单状态
- **Request**:
  ```json
  {
    "orderId": "string",
    "newStatus": "string",
    "operatorType": "enum(salesperson/factory)",
    "remark": "string"
  }
  ```
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success",
    "data": {
      "updatedOrder": {}
    }
  }
  ```
- **Auth**: 需要销售人员或工厂权限

### 5. 添加物流信息
- **Endpoint**: `POST /addLogisticsInfo`
- **Description**: 工厂发货后添加物流信息
- **Request**:
  ```json
  {
    "orderId": "string",
    "logisticsNo": "string",
    "logisticsProvider": "string"
  }
  ```
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success"
  }
  ```
- **Auth**: 工厂权限

## 支付相关API

### 6. 支付尾款
- **Endpoint**: `POST /payBalance`
- **Description**: 用户支付订单尾款
- **Request**:
  ```json
  {
    "orderId": "string"
  }
  ```
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success",
    "data": {
      "payUrl": "string"
    }
  }
  ```
- **Auth**: 需要用户登录

## 用户相关API

### 7. 微信授权登录
- **Endpoint**: `POST /login`
- **Description**: 用户微信授权登录
- **Request**:
  ```json
  {
    "code": "string"
  }
  ```
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success",
    "data": {
      "token": "string",
      "userInfo": {
        "userId": "string",
        "openid": "string",
        "unionid": "string",
        "nickname": "string",
        "avatarUrl": "string",
        "userType": "enum(customer/salesperson/factory)"
      }
    }
  }
  ```

### 8. 更新用户信息
- **Endpoint**: `POST /updateUserInfo`
- **Description**: 更新用户个人信息
- **Request**:
  ```json
  {
    "nickname": "string",
    "avatarUrl": "string",
    "phone": "string"
  }
  ```
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success"
  }
  ```
- **Auth**: 需要登录

## 产品相关API

### 9. 获取产品列表
- **Endpoint**: `GET /getProductList`
- **Description**: 获取产品列表
- **Query Params**:
  - `category`: 产品分类
  - `page`: 页码
  - `limit`: 每页数量
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success",
    "data": {
      "total": "number",
      "list": [
        {
          "productId": "string",
          "productName": "string",
          "price": "number",
          "depositRate": "number",
          "thumbnailUrl": "string",
          "stockQuantity": "number"
        }
      ]
    }
  }
  ```

### 10. 获取产品详情
- **Endpoint**: `GET /getProductDetail`
- **Description**: 获取产品详情
- **Query Params**:
  - `productId`: 产品ID
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success",
    "data": {
      "product": {
        "productId": "string",
        "productName": "string",
        "productDesc": "string",
        "price": "number",
        "depositRate": "number",
        "detailImages": [],
        "stockQuantity": "number",
        "specifications": []
      }
    }
  }
  ```

## 通知相关API

### 11. 获取通知列表
- **Endpoint**: `GET /getNotificationList`
- **Description**: 获取用户相关的通知列表
- **Query Params**:
  - `type`: 通知类型 (order/logistics/payment)
  - `readStatus`: 已读/未读过滤
  - `page`: 页码
  - `limit`: 每页数量
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success",
    "data": {
      "total": "number",
      "list": [
        {
          "notificationId": "string",
          "title": "string",
          "content": "string",
          "type": "string",
          "targetId": "string",
          "readStatus": "boolean",
          "timestamp": "timestamp"
        }
      ]
    }
  }
  ```
- **Auth**: 需要登录

### 12. 标记通知为已读
- **Endpoint**: `POST /markAsRead`
- **Description**: 标记通知为已读状态
- **Request**:
  ```json
  {
    "notificationIds": ["string"]
  }
  ```
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success"
  }
  ```

## 物流相关API

### 13. 查询物流信息
- **Endpoint**: `GET /queryLogistics`
- **Description**: 根据订单ID查询物流信息
- **Query Params**:
  - `orderId`: 订单ID
- **Response**:
  ```json
  {
    "code": 0,
    "message": "success",
    "data": {
      "logisticsNo": "string",
      "provider": "string",
      "currentStatus": "string",
      "details": [
        {
          "time": "string",
          "status": "string",
          "location": "string"
        }
      ]
    }
  }
  ```

## 权限验证说明

### 用户角色权限矩阵

| API | Customer | Salesperson | Factory |
|-----|----------|-------------|---------|
| GET /getOrderList | 自身订单 | 负责订单 | 负责订单 |
| GET /getOrderDetail | 自身订单 | 负责订单 | 负责订单 |
| POST /createOrder | ✓ | ✗ | ✗ |
| POST /updateOrderStatus | ✗ | ✓ | ✓ |
| POST /addLogisticsInfo | ✗ | ✗ | ✓ |
| POST /payBalance | ✓ | ✗ | ✗ |

## 错误处理

### HTTP状态码
- 200: 请求成功
- 400: 请求参数错误
- 401: 未授权
- 403: 权限不足
- 404: 资源不存在
- 500: 服务器内部错误

### 业务错误码
- 1000: 参数验证错误
- 1001: 订单不存在
- 1002: 权限不足
- 1003: 订单状态不允许此操作
- 1004: 库存不足
- 1005: 支付失败