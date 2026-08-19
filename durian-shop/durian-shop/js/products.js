/* =========================================================
   หน้า "สินค้าทั้งหมด" — สาธิต Set Theory แบบโต้ตอบได้จริง

   ผู้ใช้เลือกเซตย่อย S ⊆ {A, B, C, D} จากปุ่ม chip
   แล้วเลือกโหมดการรวมเซต:
     - Union (∪)        : สินค้าที่อยู่ใน "อย่างน้อยหนึ่ง" เซตที่เลือก
     - Intersection (∩)  : สินค้าที่อยู่ใน "ทุกเซต" ที่เลือกพร้อมกัน
   และมีตัวกรอง Boolean เพิ่มเติม (ลดราคา) ที่ AND เข้ากับผลลัพธ์เซต
   ========================================================= */

const state = {
  selected: new Set(), // เซตของ key หมวดหมู่ที่ผู้ใช้เลือก ⊆ {fresh, premium, frozen, signature}
  mode: "union",        // "union" (∪) หรือ "intersect" (∩)
  discountOnly: false,  // เงื่อนไข boolean เพิ่มเติม
};

function computeResult() {
  const chosen = [...state.selected];

  // ไม่เลือกเซตย่อยเลย = แสดงเซตทั้งหมด U
  let result;
  if (chosen.length === 0) {
    result = PRODUCTS;
  } else if (state.mode === "union") {
    // Union: p ∈ A ∪ B ∪ ...  <=>  p.categories ตัดกับ chosen อย่างน้อย 1 ตัว
    result = PRODUCTS.filter((p) => chosen.some((c) => p.categories.includes(c)));
  } else {
    // Intersection: p ∈ A ∩ B ∩ ...  <=>  p.categories มีครบทุกตัวใน chosen
    result = PRODUCTS.filter((p) => chosen.every((c) => p.categories.includes(c)));
  }

  // เงื่อนไข Boolean เพิ่มเติม (AND) — ตัวกรองราคา ไม่ใช่การกรองเซตหมวดหมู่
  if (state.discountOnly) {
    result = result.filter(isOnDiscount);
  }

  return result;
}

function symbolExpr() {
  const chosen = [...state.selected];
  if (chosen.length === 0) return "U (สินค้าทั้งหมด)";
  const syms = chosen.map((c) => CATEGORY_SET[c].symbol);
  const opChar = state.mode === "union" ? " ∪ " : " ∩ ";
  let expr = syms.join(opChar);
  if (state.discountOnly) expr += " ∧ ลดราคา";
  return expr;
}

function updateReadout(resultCount) {
  const readout = document.querySelector("#set-readout");
  if (!readout) return;
  readout.innerHTML = `ผลลัพธ์เซตปัจจุบัน: <span class="set-expr">${symbolExpr()}</span> &nbsp;→&nbsp; พบ <strong>${resultCount}</strong> รายการ`;
}

function rerender() {
  const result = computeResult();
  renderGrid(result, "#product-grid");
  updateReadout(result.length);
}

function initChips() {
  document.querySelectorAll(".chip[data-cat]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const cat = chip.dataset.cat;
      if (state.selected.has(cat)) {
        state.selected.delete(cat);
        chip.classList.remove("active");
      } else {
        state.selected.add(cat);
        chip.classList.add("active");
      }
      rerender();
    });
  });

  const discountChip = document.querySelector("#chip-discount");
  if (discountChip) {
    discountChip.addEventListener("click", () => {
      state.discountOnly = !state.discountOnly;
      discountChip.classList.toggle("active", state.discountOnly);
      rerender();
    });
  }
}

function initModeToggle() {
  document.querySelectorAll(".set-mode button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll(".set-mode button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      rerender();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initChips();
  initModeToggle();
  rerender();
});
