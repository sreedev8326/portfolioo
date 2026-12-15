(() => {
  const ARCH_LAYER_DETAILS = {
    client: {
      label: "Client Deck",
      text: "Built with React, Vite, and Tailwind CSS to provide responsive product browsing, listing views, and authenticated student interfaces."
    },
    api: {
      label: "Security & API Bridge",
      text: "Handles RESTful routing with Express.js, stateless session verification using JWT tokens, and secure password hashing via bcryptjs."
    },
    data: {
      label: "Treasure Vault (Data)",
      text: "Uses MongoDB with Mongoose schemas for structured user and marketplace data, alongside Cloudinary for media asset storage."
    }
  };

  const PROJECTS_DATA = {
    campuskart: {
      title: "CampusKart – A Student Marketplace",
      status: "Status: Under Development",
      problem:
        "Students often lack a dedicated, structured platform within their college community to list, discover, and exchange used textbooks, electronics, and academic items.",
      solution:
        "Designed a decoupled full-stack web application pairing a React + Vite + Tailwind CSS frontend with a Node.js + Express.js backend, MongoDB + Mongoose data layer, and Cloudinary media storage.",
      contribution:
        "Implemented user authentication and account management flows using JWT Authentication for stateless session verification and bcryptjs for secure password hashing alongside core marketplace functionality.",
      outcomes:
        "Currently under active development as a practical full-stack and web-application-security engineering build.",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT Authentication",
        "bcryptjs",
        "Cloudinary"
      ],
      githubUrl: "https://github.com/sreedev8326"
    },
    portfolio: {
      title: "Digital Grand Line – Interactive Portfolio",
      status: "Status: Live Static Build",
      problem:
        "Conventional developer portfolios can feel generic, while overly complex theme sites risk hiding recruiter-essential details.",
      solution:
        "Built a zero-framework One Piece-themed interactive portfolio using pure HTML5, CSS3, and Vanilla JavaScript (ES6+), featuring the Cyber Cyber no Mi Devil Fruit reveal system, Haki skills explorer, and Pirate Night / Treasure Day themes.",
      contribution:
        "Authored all semantic HTML, custom SVG illustrations, Web Audio API opt-in sound effects, Intersection Observer scroll animations, and keyboard-accessible modals.",
      outcomes:
        "Runs directly in any modern browser or via VS Code Live Server with no build tools, databases, or external API dependencies.",
      technologies: [
        "HTML5",
        "CSS3",
        "Vanilla JavaScript (ES6+)",
        "Original SVG Art",
        "Web Audio API"
      ],
      githubUrl: "https://github.com/sreedev8326"
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    // 1. CampusKart Architecture Layer Inspector
    const archNodes = document.querySelectorAll("[data-arch-layer]");
    const archInspector = document.getElementById("arch-inspector");

    archNodes.forEach((node) => {
      node.addEventListener("click", () => {
        const layerKey = node.getAttribute("data-arch-layer");
        const detail = ARCH_LAYER_DETAILS[layerKey];
        if (!detail || !archInspector) return;

        archNodes.forEach((n) => {
          const isCurrent = n === node;
          n.classList.toggle("is-active", isCurrent);
          n.setAttribute("aria-selected", String(isCurrent));
        });

        const labelEl = archInspector.querySelector(".arch-inspector-label");
        const textEl = archInspector.querySelector(".arch-inspector-text");
        if (labelEl) labelEl.textContent = detail.label;
        if (textEl) textEl.textContent = detail.text;
      });
    });

    // 2. Project Category Filters
    const filterButtons = Array.from(document.querySelectorAll("[data-project-filter]"));
    const missionPosters = Array.from(document.querySelectorAll("#missions-list .mission-poster"));

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-project-filter") || "all";
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        missionPosters.forEach((poster) => {
          const cat = poster.getAttribute("data-project-category") || "";
          poster.classList.toggle("is-hidden", filter !== "all" && cat !== filter);
        });
      });
    });

    // 3. Project Mission Report Modal
    const modal = document.getElementById("project-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalStatus = document.getElementById("modal-status");
    const modalBody = document.getElementById("modal-body");
    const modalFooter = document.getElementById("modal-footer");
    const modalClose = document.getElementById("modal-close");
    let lastFocusedEl = null;

    function createModalSection(heading, text) {
      const section = document.createElement("div");
      section.className = "modal-section";
      const h4 = document.createElement("h4");
      h4.textContent = heading;
      const p = document.createElement("p");
      p.textContent = text;
      section.append(h4, p);
      return section;
    }

    function openProjectModal(projectId) {
      const project = PROJECTS_DATA[projectId];
      if (!project || !modal || !modalBody || !modalFooter) return;

      lastFocusedEl = document.activeElement;
      if (modalTitle) modalTitle.textContent = project.title;
      if (modalStatus) modalStatus.textContent = project.status;

      modalBody.replaceChildren(
        createModalSection("Problem Addressed", project.problem),
        createModalSection("Solution Implemented", project.solution),
        createModalSection("My Contribution", project.contribution),
        createModalSection("Current Status & Scope", project.outcomes)
      );

      const techSection = document.createElement("div");
      techSection.className = "modal-section";
      const techHeading = document.createElement("h4");
      techHeading.textContent = "Technologies Used";
      const tagList = document.createElement("ul");
      tagList.className = "tag-list";
      project.technologies.forEach((tech) => {
        const li = document.createElement("li");
        li.className = "tag";
        li.textContent = tech;
        tagList.appendChild(li);
      });
      techSection.append(techHeading, tagList);
      modalBody.appendChild(techSection);

      modalFooter.replaceChildren();
      if (project.githubUrl) {
        const ghLink = document.createElement("a");
        ghLink.href = project.githubUrl;
        ghLink.target = "_blank";
        ghLink.rel = "noopener noreferrer";
        ghLink.className = "btn btn-primary btn-sm";
        ghLink.textContent = "View GitHub Profile";
        modalFooter.appendChild(ghLink);
      }

      const closeFooterBtn = document.createElement("button");
      closeFooterBtn.type = "button";
      closeFooterBtn.className = "btn btn-secondary btn-sm";
      closeFooterBtn.textContent = "Close";
      closeFooterBtn.addEventListener("click", closeProjectModal);
      modalFooter.appendChild(closeFooterBtn);

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (modalClose) modalClose.focus();
    }

    function closeProjectModal() {
      if (!modal || !modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    document.querySelectorAll("[data-open-project]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        openProjectModal(trigger.getAttribute("data-open-project"));
      });
    });

    if (modalClose) modalClose.addEventListener("click", closeProjectModal);

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeProjectModal();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeProjectModal();
    });
  });
})();
