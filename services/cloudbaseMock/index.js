export const USER_ID = 'USER_MOCK';

export function createId() {
  return Array.from({ length: 16 })
    .map(() => Math.floor(Math.random() * 16).toString(16))
    .join('');
}

export const SPU = [
  {
    owner: '1856254275343773698',
    priority: 1,
    swiper_images: ['https://via.placeholder.com/300x300/FFD700/000000?text=AAA+电池'],
    createdAt: 1731488370507,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    name: '超耐久AAA碱性电池 4节装',
    detail:
      '<p style="text-align: center"><span style="font-size: 32px"><strong><span style="color: #e74c3c"><i>超耐久AAA碱性电池 4节装</i></span></strong></span></p><p style="text-align: center"><span class="exeditor-picture"><img src="https://via.placeholder.com/300x300/FFD700/000000?text=AAA+电池" width="356" height="356"></span></p><p style="text-align: center">持久耐用，适用于遥控器、钟表、玩具等低功耗设备</p><p style="text-align: center"><span style="font-family: STKaiti, 华文楷体, serif">高容量，低自放电，持久续航</span></p>',
    cover_image: 'https://via.placeholder.com/300x300/FFD700/000000?text=AAA+电池',
    _id: 'P1_bat',
    updatedAt: 1731488370507,
    status: 'ENABLED',
  },
  {
    owner: '1856254275343773698',
    priority: 1,
    swiper_images: ['https://via.placeholder.com/300x300/C0C0C0/000000?text=AA+电池'],
    createdAt: 1731488370653,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    name: '高性能AA碱性电池 8节装',
    detail:
      '<p style="text-align: center"><span style="font-size: 32px"><strong><span style="color: #3498db"><i>高性能AA碱性电池 8节装</i></span></strong></span></p><p style="text-align: center"><span class="exeditor-picture"><img src="https://via.placeholder.com/300x300/C0C0C0/000000?text=AA+电池" width="356" height="356"></span></p><p style="text-align: center">适用于数码相机、游戏手柄、手电筒等高功耗设备</p><p style="text-align: center"><span style="font-family: STKaiti, 华文楷体, serif">高电流输出，稳定供电</span></p>',
    cover_image: 'https://via.placeholder.com/300x300/C0C0C0/000000?text=AA+电池',
    _id: 'P2_bat',
    updatedAt: 1731488370653,
    status: 'ENABLED',
  },
  {
    owner: '1856254275343773698',
    priority: 2,
    swiper_images: ['https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=9V+电池'],
    createdAt: 1731488370775,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    name: '优质9V叠层电池 1块装',
    detail:
      '<p style="text-align: center"><span style="font-size: 32px"><strong><span style="color: #9b59b6"><i>优质9V叠层电池 1块装</i></span></strong></span></p><p style="text-align: center"><span class="exeditor-picture"><img src="https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=9V+电池" width="356" height="356"></span></p><p style="text-align: center">适用于烟雾报警器、万用表、遥控器等设备</p><p style="text-align: center"><span style="font-family: STKaiti, 华文楷体, serif">电压稳定，使用寿命长</span></p>',
    cover_image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=9V+电池',
    _id: 'P3_bat',
    updatedAt: 1731488370775,
    status: 'ENABLED',
  },
  {
    owner: '1856254275343773698',
    priority: 2,
    swiper_images: ['https://via.placeholder.com/300x300/F39C12/000000?text=充电电池'],
    createdAt: 1731488370922,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    name: '可充电AAA镍氢电池 4节套装',
    detail:
      '<p style="text-align: center"><span style="font-size: 32px"><strong><span style="color: #27ae60"><i>可充电AAA镍氢电池 4节套装</i></span></strong></span></p><p style="text-align: center"><span class="exeditor-picture"><img src="https://via.placeholder.com/300x300/F39C12/000000?text=充电电池" width="356" height="356"></span></p><p style="text-align: center">可重复充电500次以上，环保经济</p><p style="text-align: center"><span style="font-family: STKaiti, 华文楷体, serif">低自放电，持久保持电量</span></p>',
    cover_image: 'https://via.placeholder.com/300x300/F39C12/000000?text=充电电池',
    _id: 'P4_bat',
    updatedAt: 1731488370922,
    status: 'ENABLED',
  },
];

export const SKU = [
  {
    owner: '1856254275343773698',
    image: 'https://via.placeholder.com/300x300/FFD700/000000?text=AAA+电池',
    createdAt: 1731488369320,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    price: 1800, // 18元
    count: 200,
    description: '超耐久AAA碱性电池 4节装',
    spu: { _id: 'P1_bat' },
    _id: 'K1_bat',
    updatedAt: 1731488369320,
  },
  {
    owner: '1856254275343773698',
    image: 'https://via.placeholder.com/300x300/C0C0C0/000000?text=AA+电池',
    createdAt: 1731488369644,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    price: 2500, // 25元
    count: 150,
    description: '高性能AA碱性电池 8节装',
    spu: { _id: 'P2_bat' },
    _id: 'K2_bat',
    updatedAt: 1731488369644,
  },
  {
    owner: '1856254275343773698',
    image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=9V+电池',
    createdAt: 1731488369981,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    price: 1200, // 12元
    count: 100,
    description: '优质9V叠层电池',
    spu: { _id: 'P3_bat' },
    _id: 'K3_bat',
    updatedAt: 1731488369981,
  },
  {
    owner: '1856254275343773698',
    image: 'https://via.placeholder.com/300x300/F39C12/000000?text=充电电池',
    createdAt: 1731488370145,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    price: 4500, // 45元
    count: 80,
    description: '可充电AAA镍氢电池 4节套装',
    spu: { _id: 'P4_bat' },
    _id: 'K4_bat',
    updatedAt: 1731488370145,
  },
  {
    owner: '1856254275343773698',
    image: 'https://via.placeholder.com/300x300/F39C12/000000?text=充电电池',
    createdAt: 1731488370290,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    price: 6800, // 68元
    count: 60,
    description: '可充电AAA镍氢电池 8节大容量套装',
    spu: { _id: 'P4_bat' },
    _id: 'K5_bat',
    updatedAt: 1731488370290,
  },
];

export const HOME_SWIPER = [
  {
    images: ['https://qcloudimg.tencent-cloud.cn/raw/1e793c70bb4f521fe277b2c207ab81b4.png'],
    _id: 'A3QFLT6UVN',
  },
];

export const CATEGORY = [
  {
    owner: '1856254275343773698',
    createdAt: 1731488366964,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    name: '电池',
    spu: [],
    _id: 'C1_bat',
    child_cate: [
      {
        image: 'https://via.placeholder.com/300x300/FFD700/000000?text=AAA+电池',
        name: 'AAA电池',
        _id: 'CC1_bat',
      },
      {
        image: 'https://via.placeholder.com/300x300/C0C0C0/000000?text=AA+电池',
        name: 'AA电池',
        _id: 'CC2_bat',
      },
      {
        image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=9V+电池',
        name: '9V电池',
        _id: 'CC3_bat',
      },
      {
        image: 'https://via.placeholder.com/300x300/F39C12/000000?text=充电电池',
        name: '充电电池',
        _id: 'CC4_bat',
      },
    ],
    updatedAt: 1731488366964,
  },
  {
    owner: '1856254275343773698',
    image: 'https://via.placeholder.com/300x300/FFD700/000000?text=AAA+电池',
    createdAt: 1731488367108,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    name: 'AAA电池',
    spu: [{ _id: 'P1_bat' }],
    _id: 'CC1_bat',
    child_cate: [],
    updatedAt: 1731488367108,
  },
  {
    owner: '1856254275343773698',
    image: 'https://via.placeholder.com/300x300/C0C0C0/000000?text=AA+电池',
    createdAt: 1731488367273,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    name: 'AA电池',
    spu: [{ _id: 'P2_bat' }],
    _id: 'CC2_bat',
    child_cate: [],
    updatedAt: 1731488367273,
  },
  {
    owner: '1856254275343773698',
    image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=9V+电池',
    createdAt: 1731488367571,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    name: '9V电池',
    spu: [{ _id: 'P3_bat' }],
    _id: 'CC3_bat',
    child_cate: [],
    updatedAt: 1731488367571,
  },
  {
    owner: '1856254275343773698',
    image: 'https://via.placeholder.com/300x300/F39C12/000000?text=充电电池',
    createdAt: 1731488367913,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    _openid: '1856254275343773698',
    name: '充电电池',
    spu: [{ _id: 'P4_bat' }],
    _id: 'CC4_bat',
    child_cate: [],
    updatedAt: 1731488367913,
  },
];

export const ATTR_VALUE = [
  {
    owner: '1856254275343773698',
    createdAt: 1731488369101,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    attr_name: { name: '数量', _id: 'N2_prod' },
    _openid: '1856254275343773698',
    _id: 'V4_prod',
    sku: [{ _id: 'K6_prod' }],
    value: '2 个',
    updatedAt: 1731488369101,
  },
  {
    owner: '1856254275343773698',
    createdAt: 1731488368972,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    attr_name: { name: '数量', _id: 'N2_prod' },
    _openid: '1856254275343773698',
    _id: 'V3_prod',
    sku: [{ _id: 'K5_prod' }],
    value: '1 个',
    updatedAt: 1731488368972,
  },
  {
    owner: '1856254275343773698',
    createdAt: 1731488368836,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    attr_name: { name: '尺码', _id: 'N1_prod' },
    _openid: '1856254275343773698',
    _id: 'V2_prod',
    sku: [{ _id: 'K4_prod' }],
    value: '34 码',
    updatedAt: 1731488368836,
  },
  {
    owner: '1856254275343773698',
    createdAt: 1731488368490,
    createBy: '1856254275343773698',
    updateBy: '1856254275343773698',
    attr_name: { name: '尺码', _id: 'N1_prod' },
    _openid: '1856254275343773698',
    _id: 'V1_prod',
    sku: [{ _id: 'K3_prod' }],
    value: '33 码',
    updatedAt: 1731488368490,
  },
];

export const COMMENTS = [
  {
    owner: '1788891669799862274',
    createdAt: 1728899184779,
    createBy: '1788891669799862274',
    updateBy: '1788891669799862274',
    order_item: {
      _id: 'A6JRQ0YB2G',
    },
    spu: {
      _id: 'A3QFLUSAK2',
    },
    _openid: '1788891669799862274',
    rating: 5,
    _id: 'A6JRGRT6U8',
    reply: '',
    content: '好好好',
    updatedAt: 1728899339993,
  },
];
COMMENTS.pop(); // 默认没数据，先塞后清是为了有编辑器提示

export const CART_ITEM = [
  {
    count: 8,
    _id: 'A6JQYSJJSL',
    sku: {
      _id: 'A3QFLRCZFW',
    },
  },
];

CART_ITEM.pop();

export const DELIVERY_INFO = [
  {
    name: '客人a',
    address: '深圳湾一号',
    _id: 'A6JRPE3NYG',
    phone: '13858585858',
  },
];

DELIVERY_INFO.pop();

export const ORDER = [
  {
    status: '',
    delivery_info: { _id: '' },
    _id: '',
  },
];

ORDER.pop();

export const ORDER_ITEM = [
  {
    count: 0,
    sku: {
      _id: '',
    },
    order: {
      _id: '',
    },
    _id: '',
  },
];

ORDER_ITEM.pop();
