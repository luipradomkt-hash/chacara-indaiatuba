/* Lightweight gallery lightbox — zero dependencies */
(function () {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const imgEl = lightbox.querySelector(".lightbox-img");
  const captionEl = lightbox.querySelector(".lightbox-caption");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const prevBtn = lightbox.querySelector("[data-lightbox-prev]");
  const nextBtn = lightbox.querySelector("[data-lightbox-next]");
  const triggers = Array.from(document.querySelectorAll("[data-gallery-item]"));

  if (!triggers.length) return;

  let currentIndex = 0;
  let lastFocused = null;

  function render(index) {
    currentIndex = (index + triggers.length) % triggers.length;
    const item = triggers[currentIndex];
    imgEl.src = item.dataset.src || "";
    imgEl.alt = item.dataset.alt || "";
    captionEl.textContent = `${currentIndex + 1} / ${triggers.length} — ${item.dataset.caption || ""}`;
  }

  function open(index) {
    lastFocused = document.activeElement;
    render(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  triggers.forEach((btn, idx) => {
    btn.addEventListener("click", () => open(idx));
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => render(currentIndex - 1));
  nextBtn.addEventListener("click", () => render(currentIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") render(currentIndex - 1);
    if (e.key === "ArrowRight") render(currentIndex + 1);
  });
})();
