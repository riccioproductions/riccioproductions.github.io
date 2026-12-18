// Striscia di foto: avanza di una foto alla volta e, arrivata in fondo, torna indietro.
// Si ferma con il mouse sopra, con il tocco e con la tastiera.
const PAUSE = 2500; // pausa su ogni foto, in millisecondi

const strip = document.querySelector(".photo-strip");

// Chi ha chiesto meno animazioni vede la striscia ferma, da scorrere a mano.
if (strip && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const items = [...strip.children];
  const active = { visible: false, hover: false, focus: false, touch: false };
  let forward = true;
  let timer;

  function step() {
    const max = strip.scrollWidth - strip.clientWidth;
    const stops = items.map((item) => Math.min(item.offsetLeft - items[0].offsetLeft, max));
    const next = () => stops.find((x) => x > strip.scrollLeft + 2);
    const previous = () => stops.findLast((x) => x < strip.scrollLeft - 2);

    let left = forward ? next() : previous();
    if (left === undefined) {
      forward = !forward;
      left = forward ? next() : previous();
    }
    if (left !== undefined) strip.scrollTo({ left, behavior: "smooth" });
  }

  // La pausa riparte da capo a ogni movimento, automatico o manuale.
  function schedule() {
    clearTimeout(timer);
    if (active.visible && !active.hover && !active.focus && !active.touch) {
      timer = setTimeout(step, PAUSE);
    }
  }

  function set(name, value) {
    active[name] = value;
    schedule();
  }

  strip.addEventListener("scroll", schedule, { passive: true });
  strip.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && set("hover", true));
  strip.addEventListener("pointerleave", () => set("hover", false));
  strip.addEventListener("focusin", () => set("focus", true));
  strip.addEventListener("focusout", () => set("focus", false));
  strip.addEventListener("touchstart", () => set("touch", true), { passive: true });
  strip.addEventListener("touchend", () => set("touch", false));
  strip.addEventListener("touchcancel", () => set("touch", false));

  new IntersectionObserver(([entry]) => set("visible", entry.isIntersecting)).observe(strip);
}
