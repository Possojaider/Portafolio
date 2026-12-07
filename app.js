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
