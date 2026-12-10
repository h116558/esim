# eSIM USA 落地页 · 使用说明

一个纯静态的美国 eSIM 销售页（英文），PayPal 收款，套餐可自行维护。

## 文件
- `index.html` — 页面主体（结构 / 样式 / PayPal 逻辑）
- `plans.js`  — **套餐数据，以后只改这个文件**
- `README.md` — 本说明

## 本地预览
直接双击 `index.html` 用浏览器打开即可看到页面（PayPal 按钮需填 Client ID 后才真正可用）。

## 上线（任选一种，免费）
- **Vercel / Netlify**：把整个 `esim-usa` 文件夹拖上去，或连 GitHub 仓库，自动部署，给一个 https 域名。
- **GitHub Pages**：新建仓库 → 上传这两个文件 → Settings → Pages 开启。
- **自己的服务器**：把文件扔到任意静态目录，配好 HTTPS（PayPal 要求 HTTPS）。

> PayPal 要求页面是 **HTTPS**，本地 file:// 只能看样式，不能真付款。

## 接入 PayPal（必须做）
1. 注册 **PayPal 企业账户**（个体户执照可开；个人 PayPal 2026-06 后收款受限）。
2. 在 PayPal 开发者后台 (developer.paypal.com) 创建一个 App，拿到 **Client ID**。
3. 打开 `index.html`，找到第一行 SDK 引用，把 `YOUR_PAYPAL_CLIENT_ID` 换成你的真实 Client ID：
   ```html
   <script src="https://www.paypal.com/sdk/js?client-id=替换成你的ClientID&currency=USD&intent=capture"></script>
   ```

## 以后改套餐 / 加套餐 —— 只改 plans.js
每个套餐字段：
- `id`      唯一编号（英文+数字，不重复）
- `data`    流量 GB（数字）
- `days`    有效天数
- `price`   价格（美元，数字）
- `speed`   可选，网速文案
- `featured` true = 高亮 "Most popular"（建议只设一个）
- `active`  true 显示 / false 临时下架（不删除）

加套餐：复制一段 `{...}`，改数字，注意上一段末尾加逗号。
下架：把 `active` 改成 `false` 即可。

## 发货流程（重要）
现在 `onApprove` 里只弹了提示。真实运营你需要：
1. 建一个后端接口（或用你上游 eSIM 供应商的 **API**），支付成功后自动下单发码；
2. 把 QR 码 / 激活码通过邮件发给客户；
3. 用 PayPal 的 webhook 做“支付成功”的可靠回调（前端 onApprove 可被篡改，金额与发货以后端校验为准）。

## 合规提醒
- 本页定位：**面向出境/海外用户、在美国当地上网**的 eSIM 分销。
- 货源必须来自**有资质的上游**（持牌运营商 / 正规 eSIM 分销 API）。
- 不要宣传成“境内可用 / 翻墙流量”，也不要自称运营商官方。
- 退款政策、隐私政策、联系方式已在页面底部，上线前把邮箱换成你自己的。
