// Small page behaviour: mobile menu, running head + reading scale in the page margin, village index toggle.
// Everything is readable without this script; it only adds states.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Mobile menu */
const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const nav = document.getElementById("site-nav");
if (toggle && nav) {
  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    document.documentElement.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 1120px)").addEventListener("change", (m) => { if (m.matches) setOpen(false); });
}

/* Running head: the chapter currently in view */
const num = document.querySelector<HTMLElement>("[data-runhead-num]");
const title = document.querySelector<HTMLElement>("[data-runhead-title]");
const chapters: Record<string, [string, string]> = {
  navchannia: ["II", "Навчання"],
  pidviz: ["III", "Підвіз"],
  povsiakdennia: ["IV", "Тиждень"],
  vstup: ["V", "Вартість і вступ"],
};
if (num && title && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const c = chapters[e.target.id];
      if (c) { num.textContent = c[0]; title.textContent = c[1]; }
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  Object.keys(chapters).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

/* Reading scale (signature): fills while the page is read, «Прочитано N з 500». transform only. */
const fill = document.querySelector<HTMLElement>("[data-scale-fill]");
const count = document.querySelector<HTMLElement>("[data-scale-count]");
if (fill && count) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    fill.style.transform = `scaleY(${p.toFixed(4)})`;
    count.textContent = String(Math.round(p * 500));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* Village index: on phones show 6 villages, then «Показати всі 16 сіл» */
const index = document.querySelector<HTMLElement>("[data-index]");
const indexBtn = index?.querySelector<HTMLButtonElement>(".index__toggle");
if (index && indexBtn) {
  const phone = window.matchMedia("(max-width: 767.98px)");
  const apply = () => {
    if (phone.matches) {
      index.classList.add("is-collapsed");
      indexBtn.hidden = false;
      indexBtn.setAttribute("aria-expanded", "false");
      indexBtn.textContent = "Показати всі 16 сіл";
    } else {
      index.classList.remove("is-collapsed", "is-expanded");
      indexBtn.hidden = true;
    }
  };
  indexBtn.addEventListener("click", () => {
    const open = indexBtn.getAttribute("aria-expanded") !== "true";
    indexBtn.setAttribute("aria-expanded", String(open));
    index.classList.toggle("is-collapsed", !open);
    index.classList.toggle("is-expanded", open && !reduce.matches);
    indexBtn.textContent = open ? "Згорнути покажчик" : "Показати всі 16 сіл";
  });
  phone.addEventListener("change", apply);
  apply();
}

/* Mobile bottom bar: shown once the hero call buttons leave the screen */
const bar = document.querySelector<HTMLElement>(".mobile-bar");
const heroActions = document.querySelector<HTMLElement>(".hero__actions");
if (bar && heroActions && "IntersectionObserver" in window) {
  new IntersectionObserver((entries) => {
    for (const e of entries) bar.classList.toggle("is-shown", !e.isIntersecting && e.boundingClientRect.top < 0);
  }).observe(heroActions);
} else if (bar) {
  bar.classList.add("is-shown");
}
