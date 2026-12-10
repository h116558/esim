/* =========================================================
   套餐配置文件 —— 以后加套餐 / 改价格 / 改天数，只改这个文件
   =========================================================
   每个套餐字段说明：
   id       : 唯一编号（英文+数字，别重复，用于订单识别）
   data     : 流量大小（数字，单位 GB）
   days     : 有效天数
   price    : 价格（数字，美元 USD）
   speed    : 可选，网速说明，省略则显示默认 "Up to 4G/5G speed"
   featured : true 则显示为 "Most popular" 高亮卡片（一般只设一个）
   active   : true 才在页面显示；false 可临时下架而不删除
   --------------------------------------------------------- */

const PLANS = [
  {
    id: "usa-1gb",
    data: 1,
    days: 7,
    price: 4.99,
    speed: "Up to 5G speed",
    featured: false,
    active: true
  },
  {
    id: "usa-3gb",
    data: 3,
    days: 15,
    price: 9.99,
    speed: "Up to 5G speed",
    featured: true,
    active: true
  },
  {
    id: "usa-5gb",
    data: 5,
    days: 30,
    price: 14.99,
    speed: "Up to 5G speed",
    featured: false,
    active: true
  }

  /* ↓↓↓ 以后要加新套餐，照下面格式复制一段，改数字即可 ↓↓↓
  ,
  {
    id: "usa-10gb",
    data: 10,
    days: 30,
    price: 24.99,
    speed: "Up to 5G speed",
    featured: false,
    active: true
  }
  */
];

/* 页面渲染时自动过滤掉 active:false 的套餐 */
