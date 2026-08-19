# มหาเทพเติ้ล789 — ร้านทุเรียนพรีเมียม

เว็บไซต์ 3 หน้า (HTML/CSS/JavaScript ล้วน ไม่มี framework) สำหรับงานที่ประยุกต์
หลักคณิตศาสตร์ดิสครีตเข้ากับเว็บไซต์ร้านค้าออนไลน์

## หน้าเว็บ

| หน้า | ไฟล์ | สาธิตหลักการ |
|---|---|---|
| หน้าแรก | `index.html` | **Boolean Logic** (AND / OR) คัดสินค้าขึ้นแสดงแต่ละแถว, if-else คำทักตามเวลา |
| สินค้าทั้งหมด | `products.html` | **Set Theory** — ตัวกรองแบบ Union (∪) / Intersection (∩) บนเซตหมวดหมู่สินค้า |
| แนะนำสำหรับคุณ | `recommend.html` | **if-else ซ้อนกัน** ร่วมกับ AND / OR / NOT เพื่อแนะนำสินค้า 1 ชิ้นจากคำตอบแบบทดสอบ |

ทั้ง 3 หน้าใช้โครงสร้างเดียวกัน (หัว/นำทาง/โลโก้/สี), โครงข้อมูลสินค้าเดียวกัน
(`js/data.js`) และฟังก์ชันประมวลผล/แสดงผลเดียวกัน (`js/common.js`) ตามที่โจทย์กำหนด

## การประยุกต์คณิตศาสตร์ดิสครีต

- **Set Theory**: สินค้าแต่ละชิ้นเป็นสมาชิกของเซตหมวดหมู่ (สด/พรีเมียม/แช่แข็ง/พันธุ์หายาก)
  ได้มากกว่าหนึ่งเซต หน้า "สินค้าทั้งหมด" คำนวณ Union และ Intersection ของเซตที่ผู้ใช้เลือกแบบเรียลไทม์
- **Logic / Boolean Logic**: ตรรกะ AND, OR, NOT ใช้กำหนดว่าสินค้าใดควรได้ badge อะไร,
  ควรอยู่แถว "แนะนำพิเศษวันนี้" หรือไม่ และใช้ในเงื่อนไขแบบทดสอบแนะนำสินค้า
- **เงื่อนไข if-else**: ใช้คำนวณราคาหลังหักส่วนลด, สถานะสต๊อก (พร้อมส่ง/ใกล้หมด/หมด),
  และลำดับขั้นการแนะนำสินค้าในหน้าที่ 3

ดูคอมเมนต์ในไฟล์ `js/data.js`, `js/common.js`, `js/products.js`, `js/recommend.js`
สำหรับคำอธิบายเงื่อนไขแต่ละจุดโดยละเอียด

## รันดูตัวอย่างในเครื่อง

ไม่ต้องติดตั้งอะไรเพิ่ม เปิดไฟล์ `index.html` ด้วยเบราว์เซอร์ได้ทันที
หรือถ้าต้องการรันผ่านเซิร์ฟเวอร์ในเครื่อง (แนะนำ เพื่อให้ path รูปภาพทำงานถูกต้องทุกกรณี):

```bash
cd durian-shop
python3 -m http.server 8000
# แล้วเปิด http://localhost:8000
```

## Deploy ขึ้น GitHub Pages

1. สร้าง repository ใหม่บน GitHub เช่น `durian-shop`
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้น repository (root ของ repo)
   ```bash
   git init
   git add .
   git commit -m "durian shop site"
   git branch -M main
   git remote add origin https://github.com/<username>/durian-shop.git
   git push -u origin main
   ```
3. ไปที่ repo → **Settings → Pages**
4. ในหัวข้อ **Build and deployment** เลือก Source = **Deploy from a branch**
   แล้วเลือก Branch = `main`, Folder = `/ (root)` → กด **Save**
5. รอสักครู่ แล้วเว็บไซต์จะขึ้นที่
   `https://<username>.github.io/durian-shop/`
6. นำ URL นี้ไปส่งเป็นคำตอบข้อ 5.2

## โครงสร้างไฟล์

```
durian-shop/
├── index.html
├── products.html
├── recommend.html
├── css/style.css
├── js/data.js        (ข้อมูลสินค้า + นิยามเซต)
├── js/common.js       (การ์ดสินค้า/badge ที่ใช้ร่วมทุกหน้า)
├── js/index.js        (ตรรกะหน้าแรก)
├── js/products.js     (ตัวกรอง Set Theory)
├── js/recommend.js    (ตรรกะแบบทดสอบแนะนำสินค้า)
└── images/            (ไอคอนทุเรียนแต่ละพันธุ์ วาดเป็น SVG ต้นฉบับ)
```
