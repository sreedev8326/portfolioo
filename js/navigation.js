(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
    const routeProgress = document.getElementById("route-progress");
    const scrollProgress = document.getElementById("scroll-progress");

    function closeMobileNav() {
      if (!mainNav || !menuToggle) return;
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle && mainNav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", closeMobileNav);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
          closeMobileNav();
        }
      });
    }

    const sectionIds = navLinks.map((link) => link.getAttribute("data-section"));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function updateNavigationProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (scrollProgress) {
        scrollProgress.style.width = `${scrollPct}%`;
      }

      let activeIndex = 0;
      const offset = 140;
      sections.forEach((section, index) => {
        if (section.offsetTop - offset <= scrollTop) {
          activeIndex = index;
        }
      });

      navLinks.forEach((link, index) => {
        link.classList.toggle("active", index === activeIndex);
      });

      if (routeProgress && navLinks.length > 1) {
        const routePct = (activeIndex / (navLinks.length - 1)) * 100;
        routeProgress.style.width = `${routePct}%`;
      }
    }

    window.addEventListener("scroll", updateNavigationProgress, { passive: true });
    updateNavigationProgress();
  });
})();
