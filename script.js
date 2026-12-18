// القائمة الخاصة بالهاتف
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

// إغلاق القائمة بعد الضغط على رابط
document.querySelectorAll("#navLinks a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});

// نموذج التواصل عبر WhatsApp
const contactForm = document.getElementById("contactForm");

// بدلي الرقم برقم واتساب ديالك بصيغة دولية
// مثال: 2126XXXXXXXX بدون + أو مسافات
const WHATSAPP_NUMBER = "212771673544";

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !service || !message) {
    alert("يرجى ملء جميع المعلومات.");
    return;
  }

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("يجب إضافة رقم WhatsApp في ملف script.js أولا.");
    return;
  }

  const text =
    "مرحبا، أنا " + name +
    "\nالخدمة المطلوبة: " + service +
    "\nتفاصيل الطلب: " + message;

  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(text);

  window.open(url, "_blank");
});