// scripts/seed-products.js - 产品数据播种脚本（概念性）

// 注意：在微信小程序云开发环境中，脚本一般作为云函数执行
// 这是概念性文件，实际播种应该作为云函数执行

const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const $ = db.command;

/**
 * 产品数据播种云函数
 */
exports.main = async (event, context) => {
  try {
    console.log('开始播种产品数据...');
    
    // 示例产品数据
    const sampleProducts = [
      {
        productName: '高端办公椅',
        productDesc: '人体工学设计，舒适耐用的办公椅',
        price: 1500.00,
        depositRate: 0.3, // 30%订金
        thumbnailUrl: 'https://example.com/chair-thumb.jpg',
        detailImages: [
          'https://example.com/chair1.jpg',
          'https://example.com/chair2.jpg',
          'https://example.com/chair3.jpg'
        ],
        status: 'active',
        createTime: new Date(),
        updateTime: new Date(),
        stockQuantity: 50
      },
      {
        productName: '实木餐桌',
        productDesc: '精选橡木制作，环保健康',
        price: 3200.00,
        depositRate: 0.3,
        thumbnailUrl: 'https://example.com/table-thumb.jpg',
        detailImages: [
          'https://example.com/table1.jpg',
          'https://example.com/table2.jpg'
        ],
        status: 'active',
        createTime: new Date(),
        updateTime: new Date(),
        stockQuantity: 20
      },
      {
        productName: '布艺沙发',
        productDesc: '舒适布艺沙发，适合客厅使用',
        price: 2800.00,
        depositRate: 0.3,
        thumbnailUrl: 'https://example.com/sofa-thumb.jpg',
        detailImages: [
          'https://example.com/sofa1.jpg',
          'https://example.com/sofa2.jpg',
          'https://example.com/sofa3.jpg'
        ],
        status: 'active',
        createTime: new Date(),
        updateTime: new Date(),
        stockQuantity: 15
      }
    ];

    // 批量插入产品数据
    for (const product of sampleProducts) {
      try {
        await db.collection('Products').add({
          data: product
        });
        console.log(`产品 "${product.productName}" 播种成功`);
      } catch (addError) {
        console.error(`产品 "${product.productName}" 播种失败:`, addError);
      }
    }

    return {
      code: 0,
      message: '产品数据播种完成',
      data: {
        totalProducts: sampleProducts.length,
        timestamp: new Date()
      }
    };
  } catch (error) {
    console.error('播种产品数据失败:', error);
    return {
      code: 500,
      message: error.message,
      data: null
    };
  }
};

/**
 * 用户数据播种
 */
exports.seedUsers = async (event, context) => {
  try {
    console.log('开始播种用户数据...');

    const sampleUsers = [
      {
        openid: 'mock_openid_customer_1',
        unionid: '',
        nickname: '张三',
        avatarUrl: '',
        phone: '13800138000',
        createTime: new Date(),
        lastLoginTime: new Date(),
        userType: 'customer',
        salespersonId: 'mock_salesperson_1',
        factoryId: ''
      },
      {
        openid: 'mock_openid_salesperson_1',
        unionid: '',
        nickname: '销售员A',
        avatarUrl: '',
        phone: '13900139000',
        createTime: new Date(),
        lastLoginTime: new Date(),
        userType: 'salesperson',
        salespersonId: '',
        factoryId: 'mock_factory_1'
      },
      {
        openid: 'mock_openid_factory_1',
        unionid: '',
        nickname: '工厂账号',
        avatarUrl: '',
        phone: '13700137000',
        createTime: new Date(),
        lastLoginTime: new Date(),
        userType: 'factory',
        salespersonId: '',
        factoryId: ''
      }
    ];

    // 批量插入用户数据
    for (const user of sampleUsers) {
      try {
        await db.collection('Users').add({
          data: user
        });
        console.log(`用户 "${user.nickname}" 播种成功`);
      } catch (addError) {
        console.error(`用户 "${user.nickname}" 播种失败:`, addError);
      }
    }

    return {
      code: 0,
      message: '用户数据播种完成',
      data: {
        totalUsers: sampleUsers.length,
        timestamp: new Date()
      }
    };
  } catch (error) {
    console.error('播种用户数据失败:', error);
    return {
      code: 500,
      message: error.message,
      data: null
    };
  }
};

/**
 * 订单数据播种
 */
exports.seedOrders = async (event, context) => {
  try {
    console.log('开始播种订单数据...');

    // 获取一个产品ID作为示例
    const products = await db.collection('Products').limit(1).get();
    if (!products.data || products.data.length === 0) {
      return {
        code: 1001,
        message: '没有可用的产品数据',
        data: null
      };
    }

    const productId = products.data[0]._id;
    const productName = products.data[0].productName;

    const sampleOrders = [
      {
        orderNo: `ORD${Date.now()}001`,
        userId: 'mock_openid_customer_1',
        productId: productId,
        quantity: 1,
        orderStatus: '待支付订金',
        orderAmount: 1500.00,
        depositAmount: 450.00,
        balanceAmount: 1050.00,
        receiverName: '张三',
        receiverPhone: '13800138000',
        deliveryAddress: {
          province: '广东省',
          city: '深圳市',
          district: '南山区',
          address: '科技园南区高新南道'
        },
        remark: '尽快发货',
        createTime: new Date(),
        updateTime: new Date(),
        payDepositTime: null,
        payBalanceTime: null,
        productionStartTime: null,
        shippedTime: null,
        arrivedTime: null,
        completedTime: null
      },
      {
        orderNo: `ORD${Date.now()}002`,
        userId: 'mock_openid_customer_1',
        productId: productId,
        quantity: 1,
        orderStatus: '已支付订金',
        orderAmount: 1500.00,
        depositAmount: 450.00,
        balanceAmount: 1050.00,
        receiverName: '张三',
        receiverPhone: '13800138000',
        deliveryAddress: {
          province: '广东省',
          city: '深圳市',
          district: '南山区',
          address: '科技园南区高新南道'
        },
        remark: '',
        createTime: new Date(Date.now() - 86400000), // 1天前
        updateTime: new Date(),
        payDepositTime: new Date(Date.now() - 43200000), // 12小时前
        payBalanceTime: null,
        productionStartTime: null,
        shippedTime: null,
        arrivedTime: null,
        completedTime: null
      }
    ];

    // 插入订单数据
    for (const order of sampleOrders) {
      try {
        await db.collection('Orders').add({
          data: order
        });
        console.log(`订单 "${order.orderNo}" 播种成功`);
      } catch (addError) {
        console.error(`订单 "${order.orderNo}" 播种失败:`, addError);
      }
    }

    return {
      code: 0,
      message: '订单数据播种完成',
      data: {
        totalOrders: sampleOrders.length,
        timestamp: new Date()
      }
    };
  } catch (error) {
    console.error('播种订单数据失败:', error);
    return {
      code: 500,
      message: error.message,
      data: null
    };
  }
};