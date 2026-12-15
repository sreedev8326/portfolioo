(() => {
  const HAKI_DESCRIPTIONS = {
    all: {
      badge: "All Haki",
      desc: "Displaying all verified technical skills across Cybersecurity, Ethical Hacking, Networking, Programming, Web Development, Cloud & DevOps, and Tools."
    },
    observation: {
      badge: "Observation Haki",
      desc: "Situational awareness and analytical perception: Network Security, Risk Assessment, Root Cause Analysis, and structured problem solving."
    },
    armament: {
      badge: "Armament Haki",
      desc: "Defensive & offensive technical armor: Cybersecurity Fundamentals, Ethical Hacking Concepts, Web Application Security, JWT, and bcryptjs."
    },
    conqueror: {
      badge: "Conqueror's Haki",
      desc: "Engineering execution across the stack: HTML5, CSS3, JavaScript (ES6+), React, Vite, Tailwind CSS, Node.js, Express.js, MongoDB, Cloud & DevOps."
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const hakiTabs = Array.from(document.querySelectorAll(".haki-tab[data-haki]"));
    const categoryPills = Array.from(document.querySelectorAll("[data-skill-filter]"));
    const skillCards = Array.from(document.querySelectorAll("#skills-grid .skill-card"));
    const bannerBadge = document.getElementById("haki-banner-badge");
    const bannerDesc = document.getElementById("haki-banner-desc");

    let activeHaki = "all";
    let activeCategory = "all";

    function updateBanner() {
      const info = HAKI_DESCRIPTIONS[activeHaki] || HAKI_DESCRIPTIONS.all;
      if (bannerBadge) bannerBadge.textContent = info.badge;
      if (bannerDesc) bannerDesc.textContent = info.desc;
    }

    function filterSkills() {
      skillCards.forEach((card) => {
        const hakiType = card.getAttribute("data-haki-type") || "";
        const cats = (card.getAttribute("data-skill-cats") || "").split(/\s+/);

        const matchesHaki = activeHaki === "all" || hakiType === activeHaki;
        const matchesCat = activeCategory === "all" || cats.includes(activeCategory);
        card.classList.toggle("is-hidden", !(matchesHaki && matchesCat));
      });
    }

    hakiTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeHaki = tab.getAttribute("data-haki") || "all";
        hakiTabs.forEach((t) => {
          const current = t === tab;
          t.classList.toggle("is-active", current);
          t.setAttribute("aria-selected", String(current));
        });
        updateBanner();
        filterSkills();
      });
    });

    categoryPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = pill.getAttribute("data-skill-filter") || "all";
        categoryPills.forEach((p) => p.classList.toggle("active", p === pill));
        filterSkills();
      });
    });

    updateBanner();
    filterSkills();
  });
})();
