(function () {
  // 1. Check skipLoader immediately in <head> to prevent any flash
  const urlParams = new URLSearchParams(window.location.search);
  const shouldSkip =
    sessionStorage.getItem("skipLoader") === "true" || urlParams.has("skipLoader");

  if (shouldSkip) {
    document.documentElement.classList.add("no-loader");
    sessionStorage.removeItem("skipLoader");

    if (urlParams.has("skipLoader")) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }

  // 2. Failsafe preloader dismissal
  const MAX_WAIT_MS = 2000;
  const FADE_CLEANUP_MS = 550;
  let dismissed = false;

  function dismissPreloader() {
    if (dismissed) return;
    dismissed = true;

    const preloader = document.getElementById("preloader-container");
    if (!preloader) return;

    preloader.classList.add("fade-out");
    window.setTimeout(() => {
      preloader.style.display = "none";
    }, FADE_CLEANUP_MS);
  }

  if (!shouldSkip) {
    window.addEventListener(
      "load",
      () => window.setTimeout(dismissPreloader, 250),
      { once: true }
    );
    window.setTimeout(dismissPreloader, MAX_WAIT_MS);
  }

  // 3. Guarded Back Button handler
  document.addEventListener("DOMContentLoaded", () => {
    const backBtn = document.getElementById("back-btn");
    if (!backBtn) return;

    backBtn.addEventListener("click", () => {
      if (
        document.referrer.includes(window.location.hostname) &&
        window.history.length > 1
      ) {
        sessionStorage.setItem("skipLoader", "true");
        history.back();
      } else {
        window.location.href = "/?skipLoader=true";
      }
    });
  });
})();