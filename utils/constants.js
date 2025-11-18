// utils/constants.js

// 订单状态常量
const ORDER_STATUS = {
  PENDING_DEPOSIT: '待支付订金',
  PAID_DEPOSIT: '已支付订金',
  IN_PRODUCTION: '生产中',
  SHIPPED: '已发货',
  ARRIVED: '已到货',
  PENDING_BALANCE: '待付尾款',
  PAID_BALANCE: '已收尾款',
  COMPLETED: '已完成',
  PRODUCTION_FAILED: '生产失败'
};

// 用户类型常量
const USER_TYPE = {
  CUSTOMER: 'customer',
  SALESPERSON: 'salesperson',
  FACTORY: 'factory'
};

// 支付类型常量
const PAYMENT_TYPE = {
  DEPOSIT: 'deposit',
  BALANCE: 'balance'
};

// 消息类型常量
const NOTIFICATION_TYPE = {
  ORDER: 'order',
  LOGISTICS: 'logistics',
  PAYMENT: 'payment'
};

module.exports = {
  ORDER_STATUS,
  USER_TYPE,
  PAYMENT_TYPE,
  NOTIFICATION_TYPE
};