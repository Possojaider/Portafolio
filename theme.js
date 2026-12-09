// Apply the saved appearance before the stylesheet is painted.
(() => {
  let theme = "dark";
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") theme = saved;
  } catch { /* Storage can be unavailable in private or restricted browsers. */ }
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content", theme === "light" ? "#f4f7f5" : "#101513"
  );
})();
