/* =========================================================
   Plans data — edit THIS file only, no need to touch index.html
   - Two products: global (Global Data) and usa (USA Data)
   - Each product has its own plans, note, needCard
   - paypal = PayPal payment link (ncp/payment) for that plan
   - paypal "" = button shows "Not available yet"
   - featured:true = highlight "Most Popular" (one per product)
   - active:false = temporarily hide (kept but not shown)
   ========================================================= */

const PRODUCTS = {
  /* ========== Product 1: Global Data ========== */
  global: {
    name: "Global Data",
    nameEn: "Global Data",
    emoji: "🌍",
    note: "We will send the QR code / activation code to your email.",
    needCard: false,
    needRegion: true,
    emailPlaceholder: "Enter your email to receive the QR / activation code",
    regionPlaceholder: "Enter the country / region where you will use the eSIM",
    plans: [
      { id:"global-3gb", data:3, days:30, price:6,
        paypal:"https://www.paypal.com/ncp/payment/FF43MZTBQMCKS", speed:"Up to 5G speed", featured:false, active:true },
      { id:"global-5gb", data:5, days:30, price:9,
        paypal:"https://www.paypal.com/ncp/payment/RB3TWUMZMCPU6", speed:"Up to 5G speed", featured:true, active:true },
      { id:"global-10gb", data:10, days:30, price:16,
        paypal:"https://www.paypal.com/ncp/payment/6XELKMCXKG4WQ", speed:"Up to 5G speed", featured:false, active:true },
      { id:"global-20gb", data:20, days:30, price:28,
        paypal:"https://www.paypal.com/ncp/payment/RJZ4FDMJBD3SA", speed:"Up to 5G speed", featured:false, active:true }
    ]
  },

  /* ========== Product 2: USA Data ========== */
  usa: {
    name: "USA Data",
    nameEn: "USA Data",
    emoji: "🇺🇸",
    note: "Please provide your 9-digit card number and email.",
    needCard: true,
    emailPlaceholder: "Enter your email",
    cardPlaceholder: "Enter your 9-digit card number",
    plans: [
      { id:"usa-3gb", data:3, days:30, price:6,  paypal:"https://www.paypal.com/ncp/payment/FF43MZTBQMCKS", speed:"Up to 5G speed", featured:false, active:true },
      { id:"usa-5gb", data:5, days:30, price:9,  paypal:"https://www.paypal.com/ncp/payment/RB3TWUMZMCPU6", speed:"Up to 5G speed", featured:true, active:true },
      { id:"usa-10gb", data:10, days:30, price:16, paypal:"https://www.paypal.com/ncp/payment/6XELKMCXKG4WQ", speed:"Up to 5G speed", featured:false, active:true },
      { id:"usa-20gb", data:20, days:30, price:28, paypal:"https://www.paypal.com/ncp/payment/RJZ4FDMJBD3SA", speed:"Up to 5G speed", featured:false, active:true }
    ]
  }
};

/* ========== How to use (3 steps) ========== */
const HOW_TO_USE = [
  { step:1, title:"Buy a Plan", desc:"Choose a data plan and complete payment" },
  { step:2, title:"Install eSIM", desc:"Scan the QR code or enter the activation code" },
  { step:3, title:"Start Using", desc:"Turn on Data Roaming when you arrive" }
];

/* ========== FAQ ========== */
const FAQS = [
  { q:"How do I know if my phone supports eSIM?",
    a:"You can quickly check in three ways:\n1. Dial *#06# on your phone. If the pop-up shows an EID number, your device usually supports eSIM;\n2. Go to Settings > Cellular (or Mobile Network) and look for \"Add eSIM\" or \"Add Data Plan\";\n3. Check the device compatibility list in \"My > Supported Devices\".\nAlso make sure your device is carrier-unlocked. Most China mainland versions of iPhone and other phones do NOT support eSIM." },
  { q:"How is the plan validity period calculated?",
    a:"The validity period starts when the eSIM is first activated on your device and successfully connects to the local carrier network at the destination (subject to carrier records). Installing early does not reduce the days. Once counting starts, it runs continuously for the plan's days; turning the eSIM off in settings does not pause the timer." },
  { q:"When should I install the eSIM? Any tips?",
    a:"We recommend installing 1–2 days before departure over a stable Wi-Fi connection (installation needs internet to download the profile).\n• Installing early does not consume plan days. After arrival, turn on \"Data Roaming\" for this eSIM to auto-connect;\n• Mind the latest activation time on your order. eSIMs not activated in time will expire automatically;\n• Each eSIM can usually be installed only once. After installing, do NOT delete it in settings, or it cannot be reinstalled." },
  { q:"What is an eSIM?",
    a:"An eSIM (embedded SIM) is a digital SIM built into your device's chip. No need to insert or swap a physical SIM. On an unlocked eSIM-compatible device, just set it up via \"one-tap install\", \"scan QR code\", or \"enter activation code\", and connect to the local mobile data network once you arrive." }
];
