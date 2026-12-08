// Scrolling unicorn from the October 2026 event, without its back-to-top control.
function setupScrollUnicorn() {
  const unicorn = document.querySelector(".scroll-unicorn");
  const racer = unicorn?.querySelector(".scroll-unicorn-racer");
  if (!racer) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const smallScreen = window.matchMedia("(max-width: 760px)");
  let previousScrollY = Math.max(0, window.scrollY);
  let scrollFrame = 0;
  let stopTimer = 0;

  function stopRunning() {
    window.clearTimeout(stopTimer);
    stopTimer = 0;
    unicorn.classList.remove("is-running");
  }

  function updateRunner() {
    scrollFrame = 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - document.documentElement.clientHeight);
    const scrollY = Math.min(maxScroll, Math.max(0, window.scrollY));
    const scrollDelta = scrollY - previousScrollY;
    previousScrollY = scrollY;

    if (scrollDelta === 0 || reducedMotion.matches || smallScreen.matches || document.hidden || maxScroll === 0) {
      stopRunning();
      return;
    }

    const travel = Math.max(0, unicorn.clientWidth - racer.offsetWidth);
    racer.style.transform = `translate3d(${((scrollY / maxScroll) * travel).toFixed(1)}px, 0, 0)`;
    unicorn.classList.toggle("is-reversed", scrollDelta < 0);
    unicorn.classList.add("is-running");
    window.clearTimeout(stopTimer);
    stopTimer = window.setTimeout(stopRunning, 220);
  }

  function resetRunner() {
    window.cancelAnimationFrame(scrollFrame);
    scrollFrame = 0;
    previousScrollY = Math.max(0, window.scrollY);
    stopRunning();
  }

  window.addEventListener("scroll", () => {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateRunner);
  }, { passive: true });
  window.addEventListener("resize", resetRunner, { passive: true });
  document.addEventListener("visibilitychange", resetRunner);
  for (const preference of [reducedMotion, smallScreen]) {
    if (preference.addEventListener) {
      preference.addEventListener("change", resetRunner);
    } else {
      preference.addListener(resetRunner);
    }
  }
}

setupScrollUnicorn();
