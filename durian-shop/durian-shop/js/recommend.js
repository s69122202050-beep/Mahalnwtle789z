/* =========================================================
   หน้า "แนะนำสำหรับคุณ" — สาธิต Logic เงื่อนไข if-else ซ้อนกัน
   ร่วมกับตรรกะบูลีน AND / OR / NOT เพื่อคัดเลือกสินค้า 1 ชิ้น
   ========================================================= */

const answers = { budget: null, form: null, taste: null };

function trace(msg) {
  traceLog.push(msg);
}
let traceLog = [];

function recommend() {
  traceLog = [];
  let pool = PRODUCTS;

  // เงื่อนไข if-else ชั้นที่ 1: รูปแบบสินค้า (สด หรือ แช่แข็ง)
  if (answers.form === "frozen") {
    pool = pool.filter((p) => p.categories.includes("frozen"));
    trace("เลือกรูปแบบ = แช่แข็ง → กรองเซต C (แช่แข็ง)");
  } else {
    pool = pool.filter((p) => p.categories.includes("fresh"));
    trace("เลือกรูปแบบ = สด → กรองเซต A (สด)");

    // เงื่อนไขซ้อน if-else ชั้นที่ 2: รสนิยม ใช้ NOT ร่วมกับ AND
    if (answers.taste === "rare") {
      pool = pool.filter((p) => p.categories.includes("signature"));
      trace("รสนิยม = พันธุ์หายาก → กรองเพิ่ม A ∩ D (สด ∩ พันธุ์หายาก)");
    } else {
      pool = pool.filter((p) => !p.categories.includes("signature"));
      trace("รสนิยม = คลาสสิก → กรองเพิ่ม A ∩ ¬D (สด และไม่ใช่พันธุ์หายาก)");
    }
  }

  // เงื่อนไข if-else ชั้นที่ 3: ช่วงงบประมาณ
  let lo = 0, hi = Infinity, label = "";
  if (answers.budget === "low") {
    lo = 0; hi = 250; label = "ไม่เกิน 250 ฿";
  } else if (answers.budget === "mid") {
    lo = 250; hi = 450; label = "250–450 ฿";
  } else {
    lo = 450; hi = Infinity; label = "ไม่จำกัด (≥450 ฿)";
  }
  trace(`งบประมาณที่เลือก = ${label}`);

  const inBudget = pool.filter((p) => finalPrice(p) >= lo && finalPrice(p) <= hi);

  // Boolean logic: ถ้าเซตในงบว่าง (∅) ให้ผ่อนเงื่อนไขงบประมาณ (fallback)
  let finalPool = inBudget.length > 0 ? inBudget : pool;
  if (inBudget.length === 0) {
    trace("ไม่มีสินค้าตรงงบพอดี (เซตว่าง ∅) → ผ่อนเงื่อนไขงบประมาณ แล้วเลือกราคาต่ำสุดที่เหลือ");
  }

  // เงื่อนไข AND สุดท้าย: ถ้ายังว่างอีก ให้ใช้กติกา "พรีเมียม AND สด" เป็นค่าเริ่มต้น
  if (finalPool.length === 0) {
    finalPool = PRODUCTS.filter(isPremiumFresh);
    trace("เงื่อนไขทั้งหมดไม่พบสินค้า → ใช้กติกาเริ่มต้น: พรีเมียม AND สด");
  }

  finalPool.sort((a, b) => finalPrice(a) - finalPrice(b));
  return finalPool[0];
}

function renderResult() {
  const box = document.querySelector("#result-box");
  const wrap = document.querySelector("#result-wrap");
  if (!answers.budget || !answers.form || !answers.taste) {
    wrap.hidden = true;
    return;
  }
  const pick = recommend();
  wrap.hidden = false;
  box.innerHTML = `
    <img src="${pick.img}" alt="${pick.name}">
    <div>
      <div class="eyebrow">ทุเรียนที่เหมาะกับคุณ</div>
      <h3 style="margin:.2em 0;">${pick.name}</h3>
      <p style="margin:0;color:var(--cream-dim);">${pick.subtitle}</p>
      <p class="price" style="margin:.4em 0 0;">${finalPrice(pick).toLocaleString()} ฿ <span style="font-size:.6em;color:var(--cream-dim);">${pick.unit}</span></p>
      <p class="expr set-expr" style="display:block;margin-top:10px;white-space:pre-line;">${traceLog.join("\n")}</p>
    </div>`;
}

function initOptions() {
  document.querySelectorAll(".opt-row").forEach((row) => {
    const field = row.dataset.field;
    row.querySelectorAll(".opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        answers[field] = btn.dataset.value;
        row.querySelectorAll(".opt").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderResult();
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", initOptions);
