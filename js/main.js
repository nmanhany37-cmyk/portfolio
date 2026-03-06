

document.addEventListener("DOMContentLoaded", function() {
  const darkBtn = document.getElementById("dark-mode-btn");
  const body = document.body;

  // افحص localStorage لو فيه قيمة محفوظة
  if (localStorage.getItem("darkMode") === "enabled") {
    body.classList.add("dark-mode");
    darkBtn.textContent = "☀️ Light Mode";
  }

  darkBtn.addEventListener("click", function() {
    body.classList.toggle("dark-mode");

    // تحديث نص الزر
    darkBtn.textContent = body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";

    // حفظ الاختيار في localStorage
    if (body.classList.contains("dark-mode")) {
      localStorage.setItem("darkMode", "enabled");
    } else {
      localStorage.setItem("darkMode", "disabled");
    }
  });
});
