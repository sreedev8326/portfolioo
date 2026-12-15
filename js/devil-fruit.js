(() => {
  const ABILITIES = [
    {
      haki: "Observation Haki",
      kicker: "OBSERVATION HAKI // CYBER CYBER NO MI",
      badge: "Verified Technical Skill & Interest",
      text: "Focused on Network Security, Risk Assessment, and Root Cause Analysis—training to spot vulnerabilities and trace system issues systematically.",
      meta: "Primary Interests: Cybersecurity · Ethical Hacking · Web Application Security",
      linkText: "Inspect Abilities",
      linkHref: "#skills"
    },
    {
      haki: "Armament Haki",
      kicker: "ARMAMENT HAKI // CYBER CYBER NO MI",
      badge: "Verified Security Skill & Certification",
      text: "Completed verified training in Ethical Hacking (Udemy), Introduction to Cyber Security (Simplilearn), and AI-Integrated Cloud, DevOps & Cybersecurity (IPSR Solutions Ltd).",
      meta: "Applied Security: JWT Authentication & bcryptjs password hashing in CampusKart",
      linkText: "Open Treasure Chests",
      linkHref: "#certifications"
    },
    {
      haki: "Future Sight",
      kicker: "FUTURE SIGHT // CYBER CYBER NO MI",
      badge: "Featured Project & Technical Goal",
      text: "Building CampusKart – A Student Marketplace using React, Vite, Tailwind CSS, Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, and Cloudinary (currently under development).",
      meta: "Career Goal: Safeguarding organizational IT infrastructure through cybersecurity internships",
      linkText: "View Pirate Missions",
      linkHref: "#projects"
    },
    {
      haki: "Treasure Hunter",
      kicker: "TREASURE HUNTER // CYBER CYBER NO MI",
      badge: "Education & Voyage Milestone",
      text: "Pursuing B.Tech in Information Technology (2024–2028) at Viswajyothi College of Engineering and Technology, Kerala, and completed a two-week internship at IPSR Solutions Ltd.",
      meta: "Home Port: Thodupuzha, Kerala, India · Languages: English, Malayalam",
      linkText: "Explore Adventure Log",
      linkHref: "#experience"
    },
    {
      haki: "Grand Line Explorer",
      kicker: "GRAND LINE EXPLORER // CYBER CYBER NO MI",
      badge: "Verified Profile & Navigation",
      text: "Connect with Sreedev Hrushikesh on LinkedIn or inspect repositories on GitHub to follow ongoing cybersecurity and full-stack learning builds.",
      meta: "LinkedIn: sreedev-hrushikesh-8b933932a · GitHub: github.com/sreedev8326",
      linkText: "Set Sail Together",
      linkHref: "#contact"
    }
  ];

  let soundEnabled = false;
  let audioCtx = null;

  function playPowerUnlockChime() {
    if (!soundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      const now = audioCtx.currentTime;
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.001, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.22);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.24);
      });
    } catch (_) {
      // Ignore Web Audio errors
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const fruitBtn = document.getElementById("devil-fruit-btn");
    const particlesWrap = document.getElementById("df-particles");
    const counterEl = document.getElementById("df-counter");
    const soundToggle = document.getElementById("sound-toggle");

    const modal = document.getElementById("df-modal");
    const modalKicker = document.getElementById("df-modal-kicker");
    const modalTitle = document.getElementById("df-modal-title");
    const modalBadge = document.getElementById("df-ability-badge");
    const modalText = document.getElementById("df-ability-text");
    const modalMeta = document.getElementById("df-ability-meta");
    const exploreLink = document.getElementById("df-explore-link");
    const tryAgainBtn = document.getElementById("df-try-again-btn");
    const closeBtn = document.getElementById("df-close-btn");
    const xCloseBtn = document.getElementById("df-modal-close");

    let activations = 0;
    let lastIndex = -1;
    let isAnimating = false;
    let lastFocused = null;

    if (soundToggle) {
      soundToggle.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        soundToggle.classList.toggle("is-enabled", soundEnabled);
        soundToggle.setAttribute("aria-pressed", String(soundEnabled));
        soundToggle.setAttribute(
          "title",
          soundEnabled ? "Sound Effects: On (Click to mute)" : "Sound Effects: Off (Click to enable)"
        );
        if (typeof window.showToast === "function") {
          window.showToast(soundEnabled ? "Devil Fruit SFX enabled" : "Devil Fruit SFX muted");
        }
      });
    }

    function spawnParticles() {
      if (!particlesWrap) return;
      particlesWrap.replaceChildren();
      const colors = ["#F5C542", "#087EBD", "#D62828", "#FFFFFF"];
      for (let i = 0; i < 16; i += 1) {
        const dot = document.createElement("span");
        dot.className = "df-particle";
        const angle = (Math.PI * 2 * i) / 16;
        const dist = 46 + Math.random() * 34;
        dot.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
        dot.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
        dot.style.backgroundColor = colors[i % colors.length];
        particlesWrap.appendChild(dot);
      }
    }

    function pickAbility() {
      let idx = Math.floor(Math.random() * ABILITIES.length);
      if (ABILITIES.length > 1 && idx === lastIndex) {
        idx = (idx + 1) % ABILITIES.length;
      }
      lastIndex = idx;
      return ABILITIES[idx];
    }

    function openAbilityModal(ability) {
      if (!modal) return;
      lastFocused = document.activeElement;
      if (modalKicker) modalKicker.textContent = ability.kicker;
      if (modalTitle) modalTitle.textContent = ability.haki;
      if (modalBadge) modalBadge.textContent = ability.badge;
      if (modalText) modalText.textContent = ability.text;
      if (modalMeta) modalMeta.textContent = ability.meta;
      if (exploreLink) {
        exploreLink.textContent = ability.linkText;
        exploreLink.setAttribute("href", ability.linkHref);
      }

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (xCloseBtn) xCloseBtn.focus();
    }

    function closeAbilityModal() {
      if (!modal || !modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    function triggerDevilFruit() {
      if (!fruitBtn || isAnimating) return;
      isAnimating = true;

      activations += 1;
      if (counterEl) {
        counterEl.textContent = `Activations: ${activations}`;
      }

      // 1. Shake
      fruitBtn.classList.add("is-shaking");

      window.setTimeout(() => {
        fruitBtn.classList.remove("is-shaking");
        // 2. Bite & Consume
        fruitBtn.classList.add("is-bitten", "is-consuming");
        // 3. Particle burst
        spawnParticles();
        playPowerUnlockChime();
      }, 420);

      window.setTimeout(() => {
        // 4. Reveal Ability Card
        const ability = pickAbility();
        openAbilityModal(ability);
      }, 840);

      window.setTimeout(() => {
        // 5. Reset fruit for future interactions
        fruitBtn.classList.remove("is-bitten", "is-consuming");
        if (particlesWrap) particlesWrap.replaceChildren();
        isAnimating = false;
      }, 1100);
    }

    if (fruitBtn) {
      fruitBtn.addEventListener("click", triggerDevilFruit);
    }

    if (tryAgainBtn) {
      tryAgainBtn.addEventListener("click", () => {
        closeAbilityModal();
        window.setTimeout(triggerDevilFruit, 180);
      });
    }

    if (exploreLink) {
      exploreLink.addEventListener("click", closeAbilityModal);
    }

    if (closeBtn) closeBtn.addEventListener("click", closeAbilityModal);
    if (xCloseBtn) xCloseBtn.addEventListener("click", closeAbilityModal);

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          closeAbilityModal();
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeAbilityModal();
      }
    });
  });
})();
