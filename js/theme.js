(() => {
  const STORAGE_KEY = "op-portfolio-theme";
  const root = document.documentElement;

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "night" || saved === "day") {
        return saved;
      }
    } catch (_) {
      // Ignore storage restrictions
    }
    return "night";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      const nextLabel = theme === "night" ? "Switch to Treasure Day Mode" : "Switch to Pirate Night Mode";
      toggleBtn.setAttribute("aria-label", nextLabel);
      toggleBtn.setAttribute("title", nextLabel);
    }
  }

  applyTheme(getInitialTheme());

  document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("theme-toggle");
    applyTheme(root.getAttribute("data-theme") || "night");

    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "day" ? "day" : "night";
      const next = current === "night" ? "day" : "night";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (_) {
        // Ignore storage restrictions
      }
      if (typeof window.showToast === "function") {
        window.showToast(next === "night" ? "Pirate Night Mode activated" : "Treasure Day Mode activated");
      }
    });
  });
})();
