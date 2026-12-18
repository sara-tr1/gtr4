// قراءة معلمات الرابط والبحث والتصفية.
const params = new URLSearchParams(location.search);
const search = document.querySelector("#search");
const items = document.querySelectorAll(".item");
const buttons = document.querySelectorAll("[data-category]");
let category = "all";
function filter() {
  let count = 0;
  items.forEach(item => {
    const match = item.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
    item.hidden = !(match && (category === "all" || item.dataset.type === category));
    if (!item.hidden) count++;
  });
  document.querySelector("#empty").hidden = count !== 0;
}
function choose(value) {
  category = value;
  buttons.forEach(button => {
    const active = button.dataset.category === value;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  filter();
}
if (search) {
  search.addEventListener("input", filter);
  buttons.forEach(button => button.addEventListener("click", () => choose(button.dataset.category)));
  if (["shop", "fun", "food"].includes(params.get("category"))) choose(params.get("category"));
}
// حساب تكلفة الأنشطة وإظهار قسيمة محلية.
const form = document.querySelector("#visitForm");
if (form) {
  const subject = document.querySelector("#subject");
  const quantity = document.querySelector("#quantity");
  const row = document.querySelector("#quantityRow");
  const estimate = document.querySelector("#estimate");
  const format = n => n.toLocaleString("en-US") + " د.ع";
  const unit = () => Number(subject.selectedOptions[0].dataset.price || 0);
  const total = () => unit() * Math.max(1, Math.min(20, Number(quantity.value) || 1));
  function update() {
    row.hidden = estimate.hidden = !unit();
    quantity.disabled = !unit();
    document.querySelector("#unitPrice").textContent = format(unit());
    document.querySelector("#totalPrice").textContent = format(total());
  }
  const activity = params.get("activity");
  if ([...subject.options].some(option => option.value === activity)) subject.value = activity;
  subject.addEventListener("change", update);
  quantity.addEventListener("input", update);
  update();
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!document.querySelector("#name").value.trim() || !document.querySelector("#message").value.trim()) return alert("يرجى كتابة الاسم والرسالة.");
    const result = document.querySelector("#result");
    result.textContent = "تم إنشاء الاستفسار التجريبي: " + subject.selectedOptions[0].text + (unit() ? " | التقدير: " + format(total()) : "") + ". لا يوجد حجز أو دفع.";
    result.hidden = false;
  });
}
