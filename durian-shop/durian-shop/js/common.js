/* =========================================================
   มหาเทพเติ้ล789 — ตรรกะการแสดงผลร่วม (ใช้ทุกหน้า)
   ========================================================= */

// สร้าง badge ตามเงื่อนไข if-else / boolean logic ของสินค้าแต่ละชิ้น
function buildBadges(p) {
  const badges = [];

  // if-else: ลำดับความสำคัญของป้าย (แสดงได้สูงสุดไม่ให้รก)
  if (isTopTier(p)) {
    badges.push(`<span class="badge gold">พรีเมียมคัดพิเศษ</span>`);
  } else if (p.categories.includes("premium")) {
    badges.push(`<span class="badge gold">เกรดพรีเมียม</span>`);
  }

  if (p.categories.includes("frozen")) {
    badges.push(`<span class="badge ice">แช่แข็ง</span>`);
  }

  if (isOnDiscount(p)) {
    badges.push(`<span class="badge ruby">ลด ${p.discountPct}%</span>`);
  }

  const stock = stockStatus(p);
  if (stock.cls === "warn") {
    badges.push(`<span class="badge low">ใกล้หมด</span>`);
  }

  return badges.join("");
}

// การ์ดสินค้ามาตรฐาน — ใช้โครงสร้าง/เงื่อนไขเดียวกันทุกหน้าเว็บ
function renderCard(p) {
  const price = finalPrice(p);
  const stock = stockStatus(p);
  const tags = p.categories
    .map((c) => `<span class="tag">${CATEGORY_SET[c].label}</span>`)
    .join("");

  return `
  <article class="card" data-id="${p.id}">
    <div class="card-media">
      <div class="badges">${buildBadges(p)}</div>
      <img src="${p.img}" alt="${p.name}" loading="lazy">
    </div>
    <div class="card-body">
      <h3>${p.name}</h3>
      <div class="card-tags">${tags}</div>
      <p class="card-desc">${p.subtitle}</p>
      <div class="price-row">
        <span class="price">${price.toLocaleString()} ฿</span>
        ${isOnDiscount(p) ? `<span class="price-was">${p.price.toLocaleString()} ฿</span>` : ""}
      </div>
    </div>
    <div class="card-foot">
      <span class="stock-note ${stock.cls}">${stock.label}</span>
      <span class="unit-note">${p.unit}</span>
    </div>
  </article>`;
}

function renderGrid(list, mountSelector) {
  const mount = document.querySelector(mountSelector);
  if (!mount) return;
  if (list.length === 0) {
    mount.innerHTML = `<div class="empty-state">ไม่พบสินค้าตามเงื่อนไขที่เลือก (ผลลัพธ์เซตว่าง ∅)</div>`;
    return;
  }
  mount.innerHTML = list.map(renderCard).join("");
}
