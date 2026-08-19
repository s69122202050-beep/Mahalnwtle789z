/* =========================================================
   หน้าแรก — ใช้ Boolean Logic คัดสินค้าขึ้นแสดงแต่ละแถว
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // เงื่อนไข: พรีเมียม AND (สด OR แช่แข็ง) -> แถว "แนะนำพิเศษวันนี้"
  const featured = PRODUCTS.filter(
    (p) => p.categories.includes("premium") && (p.categories.includes("fresh") || p.categories.includes("frozen"))
  );
  renderGrid(featured, "#featured-grid");

  // เงื่อนไข: อยู่ในเซตพันธุ์หายาก (signature) -> แถว "พันธุ์หายากประจำฤดูกาล"
  const rare = PRODUCTS.filter((p) => p.categories.includes("signature"));
  renderGrid(rare, "#rare-grid");

  // if-else: คำทักตามช่วงเวลา (ไม่กระทบสินค้า แต่สาธิตเงื่อนไขแบบง่าย)
  const hour = new Date().getHours();
  let greetEl = document.querySelector("#time-greeting");
  if (greetEl) {
    let text;
    if (hour < 11) {
      text = "อรุณสวัสดิ์ พรีออเดอร์รอบเช้ารับส่วนลดพิเศษ";
    } else if (hour < 17) {
      text = "สินค้าสดใหม่ส่งตรงถึงบ่ายนี้";
    } else {
      text = "สั่งวันนี้ จัดส่งเช้าพรุ่งนี้แบบด่วนพิเศษ";
    }
    greetEl.textContent = text;
  }

  // สินค้าทั้งหมด (เซต U) แสดงท้ายหน้า
  renderGrid(PRODUCTS, "#all-grid");
});
