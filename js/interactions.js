(() => {
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }
  window.showToast = showToast;

  document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Typing Animation for Professional Identity
    const typingEl = document.getElementById("hero-typing-text");
    const roles = [
      "Cybersecurity & Ethical Hacking Enthusiast",
      "B.Tech Information Technology Student",
      "Web Security & Cloud Explorer"
    ];

    if (typingEl && !prefersReducedMotion) {
      let roleIndex = 0;
      let charIndex = roles[0].length;
      let isDeleting = true;

      function tickTyping() {
        const current = roles[roleIndex];
        if (isDeleting) {
          charIndex -= 1;
          typingEl.textContent = current.slice(0, charIndex);
          if (charIndex <= 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            window.setTimeout(tickTyping, 360);
            return;
          }
          window.setTimeout(tickTyping, 36);
        } else {
          charIndex += 1;
          typingEl.textContent = current.slice(0, charIndex);
          if (charIndex >= current.length) {
            isDeleting = true;
            window.setTimeout(tickTyping, 1900);
            return;
          }
          window.setTimeout(tickTyping, 58);
        }
      }

      window.setTimeout(tickTyping, 1800);
    }

    // 2. Subtle Hero Ship Illustration Parallax (Desktop)
    const parallaxTarget = document.getElementById("hero-parallax-target");
    const heroSection = document.getElementById("hero");
    if (
      parallaxTarget &&
      heroSection &&
      !prefersReducedMotion &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      heroSection.addEventListener("mousemove", (event) => {
        const rect = heroSection.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
        parallaxTarget.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      heroSection.addEventListener("mouseleave", () => {
        parallaxTarget.style.transform = "translate3d(0, 0, 0)";
      });
    }

    // 3. Treasure Chest Certification Cards (Click / Enter / Space to open)
    const treasureCards = Array.from(document.querySelectorAll(".treasure-card"));
    treasureCards.forEach((card) => {
      function toggleChest() {
        const isOpened = card.classList.toggle("is-opened");
        card.setAttribute("aria-expanded", String(isOpened));
      }
      card.addEventListener("click", toggleChest);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleChest();
        }
      });
    });

    // 4. Certification Category Filters
    const certFilterBtns = Array.from(document.querySelectorAll("[data-cert-filter]"));
    certFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-cert-filter") || "all";
        certFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        treasureCards.forEach((card) => {
          const cat = card.getAttribute("data-category") || "";
          card.classList.toggle("is-hidden", filter !== "all" && cat !== filter);
        });
      });
    });

    // 5. Copy Email Button
    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", async () => {
        const email = copyEmailBtn.getAttribute("data-email") || "";
        if (!email) return;
        try {
          await navigator.clipboard.writeText(email);
          copyEmailBtn.textContent = "Copied!";
          showToast(`Copied ${email}`);
          window.setTimeout(() => {
            copyEmailBtn.textContent = "Copy Email";
          }, 2000);
        } catch (_) {
          showToast(`Email: ${email}`);
        }
      });
    }

    // 6. Scroll Reveal with Intersection Observer
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // 7. Back-to-Top Button
    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
      window.addEventListener(
        "scroll",
        () => {
          backToTopBtn.classList.toggle("is-visible", window.scrollY > 420);
        },
        { passive: true }
      );
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }

    // 8. Custom Pirate Compass Cursor (Desktop Fine Pointer Only)
    const customCursor = document.getElementById("custom-cursor");
    if (
      customCursor &&
      !prefersReducedMotion &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      document.addEventListener("mousemove", (event) => {
        customCursor.style.left = `${event.clientX}px`;
        customCursor.style.top = `${event.clientY}px`;
        customCursor.classList.add("is-active");
      });
      document.addEventListener("mouseleave", () => {
        customCursor.classList.remove("is-active");
      });
      document.querySelectorAll("a, button, .treasure-card").forEach((interactive) => {
        interactive.addEventListener("mouseenter", () => customCursor.classList.add("is-hovering"));
        interactive.addEventListener("mouseleave", () => customCursor.classList.remove("is-hovering"));
      });
    }
  });
})();
