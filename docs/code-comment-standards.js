/**
 * 订单管理系统 - 代码注释规范
 * 
 * 遵循项目宪法中"代码可读性第一"和"中文为项目官方语言"原则
 */

// 1. 文件头注释
/**
 * 功能描述：[用中文描述此文件的主要功能]
 * 创建日期：[YYYY-MM-DD]
 * 作者：[作者名]
 * 版本：[版本号]
 * 
 * 更新历史：
 * - [YYYY-MM-DD] [作者名] - [变更描述]
 * - [YYYY-MM-DD] [作者名] - [变更描述]
 */

// 2. 函数注释
/**
 * 函数功能：[用中文描述此函数的作用]
 * 参数：
 *   - paramName {Type} - 参数描述
 *   - paramName2 {Type} - 参数描述
 * 返回值：
 *   - {Type} - 返回值描述
 * 异常：
 *   - 可能抛出的异常及条件
 */
function sampleFunction(paramName, paramName2) {
  // 3. 代码行注释 - 用中文解释复杂逻辑
  // 根据用户类型决定权限级别
  
  // 4. 块注释 - 解释代码块的作用
  /*
   * 这段代码用于处理用户权限验证
   * 包括身份验证和权限检查
   * 如有异常将记录到日志
   */
  
  return result;
}

// 5. 类注释
/**
 * 类功能：[用中文描述此类的作用]
 * 属性：
 *   - propertyName {Type} - 属性描述
 * 方法：
 *   - methodName() - 方法描述
 */
class SampleClass {
  constructor() {
    // 构造函数注释
  }
  
  /**
   * 方法功能：[用中文描述此方法的作用]
   */
  method() {
    // 方法实现
  }
}

// 6. 变量注释
// 订单状态枚举，用于区分订单所处阶段
const ORDER_STATUS = {
  PENDING_DEPOSIT: '待支付订金',
  PAID_DEPOSIT: '已支付订金',
  IN_PRODUCTION: '生产中',
  SHIPPED: '已发货',
  ARRIVED: '已到货',
  PENDING_BALANCE: '待付尾款',
  PAID_BALANCE: '已收尾款',
  COMPLETED: '已完成'
};

// 7. 条件块注释
if (userType === 'salesperson') {
  // 销售人员有权限查看所有分配的订单
  showSalespersonView();
} else if (userType === 'factory') {
  // 工厂人员只能查看待处理的生产订单
  showFactoryView();
} else {
  // 普通客户只能查看自己的订单
  showCustomerView();
}

// 8. TODO 注释 - 使用中文描述待办事项
// TODO: 实现物流信息实时更新功能
// TODO: 添加订单评价功能
// TODO: 优化支付流程的用户体验

// 9. 警告注释
// FIXME: 此处逻辑在高并发情况下可能有问题，需要优化
// WARNING: 此函数处理敏感信息，注意数据安全