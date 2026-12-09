// Open the home page at the top instead of restoring an earlier scroll position.
// Explicit section links, such as #contacto, keep their normal behavior.
if (document.body.classList.contains("home-page") && !window.location.hash) {
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }

  const showHomeFromTop = () => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  showHomeFromTop();
  window.addEventListener("pageshow", showHomeFromTop);
  window.addEventListener("load", showHomeFromTop, { once: true });
}

const isEnglish = document.documentElement.lang === "en";
const menu = document.querySelector(".menu"),
  nav = document.querySelector("nav");
menu?.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
});
nav?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }),
);
document.querySelectorAll("[data-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    document
      .querySelectorAll("[data-filter]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    document
      .querySelectorAll(".project")
      .forEach(
        (card) =>
          (card.hidden =
            button.dataset.filter !== "all" &&
            card.dataset.category !== button.dataset.filter),
      );
    const count = document.querySelector("#project-count");
    if (count) {
      const total = document.querySelectorAll(".project:not([hidden])").length;
      count.textContent =
        total +
        (isEnglish
          ? total === 1
            ? " project"
            : " projects"
          : total === 1
            ? " proyecto"
            : " proyectos");
    }
  }),
);
document.querySelector("#copy")?.addEventListener("click", async () => {
  const status = document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText("jaiderposso53@gmail.com");
    status.textContent = isEnglish
      ? "Email copied. Let’s talk!"
      : "Correo copiado. ¡Hablemos!";
  } catch {
    status.textContent = isEnglish
      ? "You can copy: jaiderposso53@gmail.com"
      : "Puedes copiar: jaiderposso53@gmail.com";
  }
});
const gallery = [...document.querySelectorAll("[data-gallery-src]")];
let activeSlide = 0;
function showSlide(index) {
  activeSlide = (index + gallery.length) % gallery.length;
  const selected = gallery[activeSlide];
  const img = document.querySelector("#gallery-main");
  img.src = selected.dataset.gallerySrc;
  img.alt = selected.dataset.galleryCaption;
  document.querySelector("#gallery-caption").textContent =
    selected.dataset.galleryCaption;
  document.querySelector("#gallery-open").href = selected.dataset.gallerySrc;
  document.querySelector("#gallery-position").textContent =
    `${activeSlide + 1} / ${gallery.length}`;
  gallery.forEach((b, i) =>
    b.setAttribute("aria-pressed", String(i === activeSlide)),
  );
}
gallery.forEach((b, i) => b.addEventListener("click", () => showSlide(i)));
document
  .querySelector("#gallery-prev")
  ?.addEventListener("click", () => showSlide(activeSlide - 1));
document
  .querySelector("#gallery-next")
  ?.addEventListener("click", () => showSlide(activeSlide + 1));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("reveal");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(".project,.about-grid,.skills>div")
    .forEach((el) => observer.observe(el));
}

// The appearance control stays outside the collapsible navigation on mobile.
const themeToggle = document.createElement("button");
themeToggle.type = "button";
themeToggle.className = "theme-toggle";
const sunIcon = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
const moonIcon = '<path d="M20.5 13.2A8.6 8.6 0 0 1 10.8 3.5a8.6 8.6 0 1 0 9.7 9.7Z"/>';
function updateThemeControl() {
  const light = document.documentElement.dataset.theme === "light";
  const label = isEnglish
    ? (light ? "Dark mode" : "Light mode")
    : (light ? "Modo oscuro" : "Modo claro");
  themeToggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (light ? moonIcon : sunIcon) + '</svg><span>' + label + '</span>';
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content", light ? "#f4f7f5" : "#101513"
  );
}
themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("portfolio-theme", theme); } catch { /* The toggle still works without persistence. */ }
  updateThemeControl();
});
window.addEventListener("storage", (event) => {
  if (event.key === "portfolio-theme") {
    document.documentElement.dataset.theme = event.newValue === "light" ? "light" : "dark";
    updateThemeControl();
  }
});
updateThemeControl();
document.querySelector("header")?.append(themeToggle);
