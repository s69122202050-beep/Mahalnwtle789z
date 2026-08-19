/* =========================================================
   มหาเทพเติ้ล789 — ข้อมูลสินค้า (ใช้ร่วมกันทุกหน้า)

   โครงสร้างนี้คือ "เซตของสินค้า" (Universal Set: U)
   สินค้าแต่ละชิ้นเป็นสมาชิกของ U และอาจเป็นสมาชิกของเซตย่อย
   (subset) หลายเซตพร้อมกัน ผ่านคุณสมบัติ categories[]
   ========================================================= */

// เซตย่อยที่ใช้ทั้งไซต์ (Set Theory)
//   A = FRESH     เซตทุเรียนสด
//   B = PREMIUM   เซตเกรดพรีเมียม
//   C = FROZEN    เซตแช่แข็ง
//   D = SIGNATURE เซตพันธุ์หายาก/ประจำร้าน
const CATEGORY_SET = {
  fresh:     { key: "fresh",     label: "สด (A)",           symbol: "A" },
  premium:   { key: "premium",   label: "พรีเมียม (B)",      symbol: "B" },
  frozen:    { key: "frozen",    label: "แช่แข็ง (C)",       symbol: "C" },
  signature: { key: "signature", label: "พันธุ์หายาก (D)",   symbol: "D" },
};

// U = เซตสินค้าทั้งหมดของร้าน (Universal Set)
const PRODUCTS = [
  {
    id: "kanyao",
    name: "ทุเรียนก้านยาว",
    subtitle: "หวานมัน เนื้อละเอียด ก้านยาวเป็นเอกลักษณ์",
    img: "images/durian-kanyao.svg",
    categories: ["fresh", "signature"],
    price: 320,
    discountPct: 0,
    stock: 18,
    unit: "บาท / กก.",
  },
  {
    id: "puangmanee",
    name: "ทุเรียนพวงมณี",
    subtitle: "เนื้อสีเหลืองทอง กลิ่นอ่อน หวานแหลมละมุน",
    img: "images/durian-puangmanee.svg",
    categories: ["fresh", "premium"],
    price: 450,
    discountPct: 10,
    stock: 6,
    unit: "บาท / กก.",
  },
  {
    id: "monthong",
    name: "ทุเรียนหมอนทอง",
    subtitle: "เนื้อหนา เมล็ดลีบ รสชาติคลาสสิกที่ทุกคนรู้จัก",
    img: "images/durian-monthong.svg",
    categories: ["fresh", "premium"],
    price: 280,
    discountPct: 0,
    stock: 40,
    unit: "บาท / กก.",
  },
  {
    id: "kradum",
    name: "ทุเรียนกระดุม",
    subtitle: "ลูกเล็กออกก่อนใคร เนื้อแน่น หวานกำลังดี",
    img: "images/durian-kradum.svg",
    categories: ["fresh"],
    price: 190,
    discountPct: 15,
    stock: 25,
    unit: "บาท / กก.",
  },
  {
    id: "nokyip",
    name: "ทุเรียนนกหยิบ",
    subtitle: "พันธุ์ดั้งเดิมหายาก ผลผลิตจำกัดต่อฤดูกาล",
    img: "images/durian-nokyip.svg",
    categories: ["fresh", "signature"],
    price: 260,
    discountPct: 0,
    stock: 3,
    unit: "บาท / กก.",
  },
  {
    id: "frozen-premium",
    name: "หมอนทองเกรดพรีเมียมแช่แข็ง (แกะเนื้อ)",
    subtitle: "คัดเนื้อล้วนจากผลเกรด A แช่แข็งรักษาความสดทันที",
    img: "images/durian-frozen-premium.svg",
    categories: ["frozen", "premium"],
    price: 590,
    discountPct: 20,
    stock: 9,
    unit: "บาท / กล่อง 500 กรัม",
  },
];

/* =========================================================
   ฟังก์ชันประมวลผล (Boolean Logic + if-else)
   ใช้ร่วมกันทุกหน้า เพื่อให้ "หลักการประมวลผลเดียวกันทุกหน้า"
   ========================================================= */

// เงื่อนไข if-else: ราคาสุทธิหลังหักส่วนลด
function finalPrice(product) {
  if (product.discountPct > 0) {
    return Math.round(product.price * (1 - product.discountPct / 100));
  }
  return product.price;
}

// Boolean logic: มีส่วนลดหรือไม่ (ใช้ตัดสินใจแสดง badge สีทับทิม)
function isOnDiscount(product) {
  return product.discountPct > 0;
}

// if-else แบบหลายเงื่อนไข: สถานะสต๊อก
function stockStatus(product) {
  if (product.stock <= 0) {
    return { label: "สินค้าหมด", cls: "out" };
  } else if (product.stock <= 5) {
    return { label: `เหลือน้อย · ${product.stock} กก.`, cls: "warn" };
  } else {
    return { label: `พร้อมส่ง · ${product.stock} กก.`, cls: "" };
  }
}

// Boolean logic (AND): พรีเมียมและแช่แข็งพร้อมกัน -> ป้าย "พรีเมียมคัดพิเศษ"
function isTopTier(product) {
  return product.categories.includes("premium") && product.categories.includes("frozen");
}

// Boolean logic (AND): สดและพรีเมียม -> แนะนำเป็น "ของขวัญระดับพรีเมียม"
function isPremiumFresh(product) {
  return product.categories.includes("fresh") && product.categories.includes("premium");
}

// Boolean logic (NOT): พันธุ์ที่ไม่ใช่ signature และไม่ลดราคา ถือเป็นสินค้าเข้าประจำ (ทั่วไป)
function isEveryday(product) {
  return !product.categories.includes("signature") && !isOnDiscount(product);
}
