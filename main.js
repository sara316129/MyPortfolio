
/**
 * =========================================================
 * SARANGA NUWAN HATHURUSINGHE — PORTFOLIO ENGINE
 * Design: Cinematic Editorial & Quantum Tech Blue
 * Features:
 *   - Navigation and responsive menu
 *   - Typewriter effect
 *   - Project filtering and search
 *   - Project details modal
 *   - Certificate filtering
 *   - Clipboard utilities
 *   - Contact email draft
 *   - Scroll reveal
 *   - Multi-cursor Motion Rebuild mode
 * =========================================================
 */

document.addEventListener("DOMContentLoaded", () => {

  /* =======================================================
     1. NAVBAR SCROLL EFFECT
     ======================================================= */

  const navbar = document.getElementById("navbar");

  const handleScroll = () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();


  /* =======================================================
     2. MOBILE NAVIGATION MENU
     ======================================================= */

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.classList.toggle("open");

      navLinks.classList.toggle("open");

      navToggle.setAttribute(
        "aria-expanded",
        isOpen ? "true" : "false"
      );
    });

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navToggle.classList.remove("open");
        navLinks.classList.remove("open");

        navToggle.setAttribute("aria-expanded", "false");

      });

    });

    document.addEventListener("click", event => {

      if (
        navbar &&
        !navbar.contains(event.target) &&
        navLinks.classList.contains("open")
      ) {

        navToggle.classList.remove("open");
        navLinks.classList.remove("open");

        navToggle.setAttribute("aria-expanded", "false");

      }

    });

  }


  /* =======================================================
     3. TYPEWRITER EFFECT
     ======================================================= */

  const typewriterEl =
    document.getElementById("typewriterText");

  const fallbackRoles = [
    "Quantum Computing & Matrix Algorithms",
    "Data Analytics & Power BI Modeling",
    "Deep Learning & Survival Prognosis",
    "Monte Carlo 3D Simulation",
    "Cinematic Motion Graphics & Video Editing",
    "Quantitative Forex Modeling"
  ];

  const roles =
    (window.SITE_CONFIG && window.SITE_CONFIG.typewriterRoles) ||
    fallbackRoles;

  if (typewriterEl && roles.length > 0) {

    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function tickTypewriter() {

      const currentRole = roles[roleIdx];

      if (!isDeleting) {

        charIdx++;

        typewriterEl.textContent =
          currentRole.substring(0, charIdx);

        if (charIdx === currentRole.length) {

          isDeleting = true;

          setTimeout(tickTypewriter, 2000);

          return;
        }

        setTimeout(tickTypewriter, 65);

      } else {

        charIdx--;

        typewriterEl.textContent =
          currentRole.substring(0, charIdx);

        if (charIdx === 0) {

          isDeleting = false;

          roleIdx = (roleIdx + 1) % roles.length;

          setTimeout(tickTypewriter, 400);

          return;
        }

        setTimeout(tickTypewriter, 32);

      }

    }

    tickTypewriter();

  }


  /* =======================================================
     4. SCROLL SPY
     ======================================================= */

  const sections = document.querySelectorAll("section[id]");

  const navAnchors =
    document.querySelectorAll(".nav-links a");

  if (
    "IntersectionObserver" in window &&
    sections.length > 0
  ) {

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -65% 0px",
      threshold: 0
    };

    const navObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            const id =
              entry.target.getAttribute("id");

            navAnchors.forEach(anchor => {

              const href =
                anchor.getAttribute("href");

              if (href === `#${id}`) {

                anchor.classList.add("active");

              } else {

                anchor.classList.remove("active");

              }

            });

          }

        });

      },
      observerOptions
    );

    sections.forEach(section => {
      navObserver.observe(section);
    });

  }


  /* =======================================================
     5. PROJECT CATEGORY FILTER AND SEARCH
     ======================================================= */

  const projectFilterTabs =
    document.querySelectorAll(
      ".filter-tab[data-project-filter]"
    );

  const projectSearchInput =
    document.getElementById("projectSearchInput");

  const projectCards =
    document.querySelectorAll(".project-card");

  let activeCategory = "all";
  let activeSearchQuery = "";

  function filterProjects() {

    projectCards.forEach(card => {

      const cardCategory =
        card.getAttribute("data-category") || "";

      const cardTitle =
        (
          card.querySelector(".project-heading")?.textContent || ""
        ).toLowerCase();

      const cardDesc =
        (
          card.querySelector(".project-summary")?.textContent || ""
        ).toLowerCase();

      const cardTags =
        (
          card.querySelector(".project-tech-tags")?.textContent || ""
        ).toLowerCase();

      const matchesCategory =
        activeCategory === "all" ||
        cardCategory === activeCategory;

      const matchesSearch =
        !activeSearchQuery ||
        cardTitle.includes(activeSearchQuery) ||
        cardDesc.includes(activeSearchQuery) ||
        cardTags.includes(activeSearchQuery);

      if (matchesCategory && matchesSearch) {

        card.style.display = "flex";

        setTimeout(() => {

          card.style.opacity = "1";
          card.style.transform = "translateY(0)";

        }, 20);

      } else {

        card.style.opacity = "0";
        card.style.transform = "translateY(12px)";

        setTimeout(() => {
          card.style.display = "none";
        }, 250);

      }

    });

  }

  projectFilterTabs.forEach(tab => {

    tab.addEventListener("click", () => {

      projectFilterTabs.forEach(item => {
        item.classList.remove("active");
      });

      tab.classList.add("active");

      activeCategory =
        tab.getAttribute("data-project-filter");

      filterProjects();

    });

  });

  if (projectSearchInput) {

    projectSearchInput.addEventListener("input", event => {

      activeSearchQuery =
        event.target.value.trim().toLowerCase();

      filterProjects();

    });

  }


  /* =======================================================
     6. PROJECT DETAILS MODAL
     ======================================================= */

  const projectModal =
    document.getElementById("projectModal");

  const modalCloseBtn =
    document.getElementById("modalCloseBtn");

  const modalBackdrop =
    document.getElementById("modalBackdrop");

  const modalMedia =
    document.getElementById("modalMedia");

  const modalCategory =
    document.getElementById("modalCategory");

  const modalTitle =
    document.getElementById("modalTitle");

  const modalRole =
    document.getElementById("modalRole");

  const modalYear =
    document.getElementById("modalYear");

  const modalMetrics =
    document.getElementById("modalMetrics");

  const modalTools =
    document.getElementById("modalTools");

  const modalChallenge =
    document.getElementById("modalChallenge");

  const modalSolution =
    document.getElementById("modalSolution");

  const modalResults =
    document.getElementById("modalResults");

  const modalCaseStudyLink =
    document.getElementById("modalCaseStudyLink");

  let lastActiveElement = null;

  function openProjectModal(projectId) {

    if (
      !window.SITE_CONFIG ||
      !window.SITE_CONFIG.projects
    ) {
      return;
    }

    const project =
      window.SITE_CONFIG.projects.find(
        item => item.id === projectId
      );

    if (!project) return;

    lastActiveElement = document.activeElement;

    if (modalMedia) {

      modalMedia.src = project.coverImage || "";
      modalMedia.alt = project.title;

    }

    if (modalCategory) {
      modalCategory.textContent =
        project.categoryLabel || "Selected Work";
    }

    if (modalTitle) {
      modalTitle.textContent = project.title;
    }

    if (modalRole) {
      modalRole.textContent = project.role || "Lead";
    }

    if (modalYear) {
      modalYear.textContent = project.year || "2024";
    }

    if (modalMetrics) {
      modalMetrics.textContent = project.metrics || "";
    }

    if (modalTools) {

      modalTools.innerHTML = (project.tools || [])
        .map(tool => `<span class="tech-tag">${tool}</span>`)
        .join("");

    }

    if (modalChallenge && project.caseStudy) {
      modalChallenge.textContent =
        project.caseStudy.challenge || "";
    }

    if (modalSolution && project.caseStudy) {
      modalSolution.textContent =
        project.caseStudy.solution || "";
    }

    if (modalResults && project.caseStudy) {
      modalResults.textContent =
        project.caseStudy.results || "";
    }

    if (modalCaseStudyLink) {
      modalCaseStudyLink.href =
        project.detailUrl || "#";
    }

    if (projectModal) {
      projectModal.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }

  }

  function closeProjectModal() {

    if (!projectModal) return;

    projectModal.classList.remove("is-open");

    document.body.style.overflow = "";

    if (
      lastActiveElement &&
      typeof lastActiveElement.focus === "function"
    ) {
      lastActiveElement.focus();
    }

  }

  document.querySelectorAll("[data-open-modal]").forEach(button => {

    button.addEventListener("click", event => {

      event.preventDefault();

      const projectId =
        button.getAttribute("data-open-modal");

      openProjectModal(projectId);

    });

  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener(
      "click",
      closeProjectModal
    );
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener(
      "click",
      closeProjectModal
    );
  }


  /* =======================================================
     7. CERTIFICATE FILTER
     ======================================================= */

  const certFilterTabs =
    document.querySelectorAll(
      ".filter-tab[data-cert-filter]"
    );

  const certCards =
    document.querySelectorAll(".cert-card");

  certFilterTabs.forEach(tab => {

    tab.addEventListener("click", () => {

      certFilterTabs.forEach(item => {
        item.classList.remove("active");
      });

      tab.classList.add("active");

      const selectedCategory =
        tab.getAttribute("data-cert-filter");

      certCards.forEach(card => {

        const category =
          card.getAttribute("data-cert-category") || "";

        if (
          selectedCategory === "all" ||
          category === selectedCategory
        ) {

          card.style.display = "flex";

          setTimeout(() => {

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

          }, 20);

        } else {

          card.style.opacity = "0";
          card.style.transform = "translateY(12px)";

          setTimeout(() => {
            card.style.display = "none";
          }, 250);

        }

      });

    });

  });


  /* =======================================================
     8. CLIPBOARD UTILITIES AND TOAST NOTIFICATION
     ======================================================= */

  const toastContainer =
    document.getElementById("toastContainer");

  function showToast(message) {

    if (!toastContainer) {
      alert(message);
      return;
    }

    const toast = document.createElement("div");

    toast.className = "toast";
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("show");
    }, 20);

    setTimeout(() => {

      toast.classList.remove("show");

      setTimeout(() => {
        toast.remove();
      }, 350);

    }, 3000);

  }

  document.querySelectorAll("[data-copy-text]").forEach(button => {

    button.addEventListener("click", event => {

      event.preventDefault();

      const text =
        button.getAttribute("data-copy-text");

      if (!text) return;

      if (!navigator.clipboard) {
        showToast(`Copy manually: ${text}`);
        return;
      }

      navigator.clipboard.writeText(text)
        .then(() => {

          const label =
            button.getAttribute("data-copy-label") || "Text";

          showToast(`✓ Copied ${label} to clipboard!`);

        })
        .catch(() => {

          showToast(`Unable to copy automatically: ${text}`);

        });

    });

  });


  /* =======================================================
     9. INTERACTIVE CONTACT FORM
     ======================================================= */

  const contactForm =
    document.getElementById("contactForm");

  if (contactForm) {

    contactForm.addEventListener("submit", event => {

      event.preventDefault();

      const name =
        document.getElementById("formName")?.value.trim();

      const email =
        document.getElementById("formEmail")?.value.trim();

      const subject =
        document.getElementById("formSubject")?.value.trim() ||
        "Portfolio Inquiry";

      const message =
        document.getElementById("formMessage")?.value.trim();

      if (!name || !email || !message) {

        showToast(
          "Please fill in your name, email, and message."
        );

        return;

      }

      const recipient =
        (
          window.SITE_CONFIG &&
          window.SITE_CONFIG.contact.email
        ) || "2022s19398@stu.cmb.ac.lk";

      const body = encodeURIComponent(
        `From: ${name} (${email})\n\nMessage:\n${message}`
      );

      const mailtoUrl =
        `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${body}`;

      showToast(
        "Opening email client with pre-filled message..."
      );

      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 500);

    });

  }


  /* =======================================================
     10. SMOOTH SCROLL FOR IN-PAGE ANCHORS
     ======================================================= */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

      const targetId =
        this.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target =
        document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        const headerOffset = 76;

        const targetPosition =
          target.getBoundingClientRect().top +
          window.scrollY -
          headerOffset;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth"
        });

      }

    });

  });


  /* =======================================================
     11. SCROLL REVEAL OBSERVER
     ======================================================= */

  const revealElements =
    document.querySelectorAll(".reveal-init");

  if (
    "IntersectionObserver" in window &&
    revealElements.length > 0
  ) {

    const revealObserver =
      new IntersectionObserver(entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-revealed");

            revealObserver.unobserve(entry.target);

          }

        });

      }, {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
      });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("is-revealed");
    });

  }


  /* =======================================================
     12. BACK TO TOP BUTTON
     ======================================================= */

  const btnScrollTop =
    document.getElementById("btnScrollTop");

  if (btnScrollTop) {

    btnScrollTop.addEventListener("click", event => {

      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }


  /* =======================================================
     13. AUTOMATIC PORTFOLIO UI CLEANUP
     ======================================================= */

  // Change the long logo to SNH without editing index.html.

  const navLogo =
    document.querySelector(".nav-logo");

  if (navLogo) {

    const logoText = Array.from(navLogo.childNodes).find(
      node => node.nodeType === Node.TEXT_NODE
    );

    if (logoText) {
      logoText.textContent = "SNH";
    } else {
      navLogo.insertBefore(
        document.createTextNode("SNH"),
        navLogo.firstChild
      );
    }

  }


  // Remove numbers from navigation labels.

  document.querySelectorAll(".nav-links a").forEach(link => {

    link.textContent =
      link.textContent.replace(/^\s*\d+\s*/, "").trim();

  });


  // Remove handwritten parenthetical labels.

  document.querySelectorAll(
    ".hero-note, .section-handwritten"
  ).forEach(note => {
    note.remove();
  });


  // Set the portrait's actual 4:3 source dimensions.

  const portraitImage =
    document.querySelector(".portrait-img");

  if (portraitImage) {

    portraitImage.setAttribute("width", "1448");
    portraitImage.setAttribute("height", "1086");

  }


  /* =======================================================
     14. CREATE THE MOTION BUTTON
     ======================================================= */

  const navActions =
    document.querySelector(".nav-actions");

  let motionButton =
    document.getElementById("motionToggle");

  if (!motionButton && navActions) {

    motionButton = document.createElement("button");

    motionButton.type = "button";
    motionButton.className = "btn-nav-motion";
    motionButton.id = "motionToggle";

    motionButton.setAttribute(
      "aria-label",
      "Play portfolio construction animation"
    );

    motionButton.setAttribute(
      "aria-pressed",
      "false"
    );

    motionButton.title =
      "Play portfolio construction animation";

    motionButton.innerHTML = `
      <svg width="15" height="15"
           viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.9"
           stroke-linecap="round"
           stroke-linejoin="round"
           aria-hidden="true">
        <path d="M4 19 9 5l3.2 7.1L19 9l-5 10-2.1-5.1L4 19Z" />
        <path d="m16 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" />
      </svg>
      <span>Motion</span>
    `;

    navActions.insertBefore(
      motionButton,
      navActions.firstChild
    );

  }


  /* =======================================================
     15. MOTION REBUILD MODE
     ======================================================= */

  // Rebuild the real website elements in place.
  // This feature only runs when the user clicks Motion.

  let motionRunning = false;
  let motionCancelled = false;
  let motionOverlay = null;
  let originalMotionScroll = 0;

  const motionAnimations = new Set();

  const motionColors = [
    "#00d2ff",
    "#a78bfa",
    "#ffb86b",
    "#7ee787",
    "#ff7aa8",
    "#8ab4ff"
  ];

  const motionLabels = [
    "LAYOUT",
    "IDENTITY",
    "VISUALS",
    "CONTENT",
    "INTERFACE",
    "DETAILS"
  ];


  /* -------------------------------------------------------
     BUILD STAGES
     ------------------------------------------------------- */

  const motionStages = [

    {
      label: "NAVIGATION / STRUCTURE",
      anchor: document.querySelector(".navbar"),
      selectors: [
        ".nav-brand",
        ".nav-links li",
        ".nav-actions > a"
      ]
    },

    {
      label: "HERO / PERSONAL IDENTITY",
      anchor: document.getElementById("home"),
      selectors: [
        ".hero-eyebrow",
        ".hero-headline",
        ".hero-typewriter-wrap",
        ".hero-bio",
        ".hero-metrics-grid",
        ".hero-ctas",
        ".hero-portrait-wrap"
      ]
    },

    {
      label: "ABOUT / RESEARCH INTERESTS",
      anchor: document.getElementById("about"),
      selectors: [
        ".about .section-header",
        ".about-narrative > p",
        ".about-focus-grid .focus-card",
        ".media-highlight-card"
      ]
    },

    {
      label: "PROJECTS / SELECTED WORK",
      anchor: document.getElementById("projects"),
      selectors: [
        ".projects .section-header",
        ".projects-controls",
        ".projects .project-card"
      ]
    },

    {
      label: "SKILLS / TECHNICAL TOOLKIT",
      anchor: document.getElementById("skills"),
      selectors: [
        ".skills .section-header",
        ".marquee-strip",
        ".skill-cat-card"
      ]
    },

    {
      label: "CREDENTIALS / CERTIFICATES",
      anchor: document.getElementById("certificates"),
      selectors: [
        ".certificates .section-header",
        ".cert-filter-row",
        ".cert-card"
      ]
    },

    {
      label: "ACADEMICS / EDUCATION",
      anchor: document.getElementById("education"),
      selectors: [
        ".education .section-header",
        ".edu-card"
      ]
    },

    {
      label: "CONTACT / FINAL DETAILS",
      anchor: document.getElementById("contact"),
      selectors: [
        ".contact .section-header",
        ".contact-layout"
      ]
    },

    {
      label: "FOOTER / FINAL ASSEMBLY",
      anchor: document.querySelector(".footer"),
      selectors: [
        ".footer-inner"
      ]
    }

  ];


  /* -------------------------------------------------------
     SMALL WAIT HELPER
     ------------------------------------------------------- */

  function motionWait(milliseconds) {

    return new Promise(resolve => {
      window.setTimeout(resolve, milliseconds);
    });

  }


  /* -------------------------------------------------------
     CREATE THE MOTION OVERLAY
     ------------------------------------------------------- */

  function createMotionOverlay() {

    const overlay =
      document.createElement("div");

    overlay.className = "motion-overlay";

    overlay.setAttribute("role", "status");
    overlay.setAttribute("aria-live", "polite");

    overlay.innerHTML = `
      <div class="motion-boundary" aria-hidden="true"></div>

      <div class="motion-hud">

        <div class="motion-hud-copy">

          <span class="motion-hud-kicker">
            PORTFOLIO RECONSTRUCTION / LIVE
          </span>

          <strong
            class="motion-hud-status"
            id="motionStatus"
          >
            INITIALIZING PAGE ELEMENTS
          </strong>

          <div class="motion-progress-track">
            <div
              class="motion-progress-fill"
              id="motionProgress"
            ></div>
          </div>

        </div>

        <div class="motion-hud-side">

          <span class="motion-counter" id="motionCounter">
            00 / 09
          </span>

          <button
            type="button"
            class="motion-stop"
            id="motionStop"
          >
            Stop
          </button>

        </div>

      </div>
    `;

    document.body.appendChild(overlay);


    // Create six independent cursor pointers.

    motionColors.forEach((color, index) => {

      const cursor =
        document.createElement("div");

      cursor.className = "motion-cursor";

      cursor.style.setProperty(
        "--cursor-color",
        color
      );

      cursor.innerHTML = `
        <svg viewBox="0 0 24 30" aria-hidden="true">

          <path
            d="M2 1.5v23l6.1-6.1 4.2 9 3.2-1.5-4.2-8.8h8.3L2 1.5z"
            fill="${color}"
            stroke="#071018"
            stroke-width="1.2"
            stroke-linejoin="round"
          />

        </svg>

        <span class="motion-cursor-label">
          ${motionLabels[index]}
        </span>

        <i class="motion-cursor-ring"></i>
      `;

      overlay.appendChild(cursor);

    });


    const stopButton =
      overlay.querySelector("#motionStop");

    stopButton.addEventListener(
      "click",
      stopMotionBuild
    );

    return overlay;

  }


  /* -------------------------------------------------------
     UPDATE PROGRESS AND STATUS
     ------------------------------------------------------- */

  function setMotionStatus(label, index) {

    const status =
      document.getElementById("motionStatus");

    const counter =
      document.getElementById("motionCounter");

    const progress =
      document.getElementById("motionProgress");

    if (status) {
      status.textContent = label;
    }

    if (counter) {

      counter.textContent =
        `${String(index + 1).padStart(2, "0")} / ${String(motionStages.length).padStart(2, "0")}`;

    }

    if (progress) {

      progress.style.width =
        `${((index + 1) / motionStages.length) * 100}%`;

    }

  }


  /* -------------------------------------------------------
     GET THE REAL PAGE ELEMENTS FOR EACH STAGE
     ------------------------------------------------------- */

  function getMotionTargets(stage) {

    const targets = [];

    stage.selectors.forEach(selector => {

      document.querySelectorAll(selector).forEach(element => {

        if (
          !targets.includes(element) &&
          !element.closest(".project-modal")
        ) {

          targets.push(element);

        }

      });

    });

    return targets;

  }


  /* -------------------------------------------------------
     HIDE ALL MOTION TARGETS BEFORE RECONSTRUCTION
     ------------------------------------------------------- */

  function setMotionPending() {

    const allTargets = [];

    motionStages.forEach(stage => {

      getMotionTargets(stage).forEach(element => {

        if (!allTargets.includes(element)) {
          allTargets.push(element);
        }

      });

    });

    allTargets.forEach(element => {

      element.classList.add("motion-pending");

      element.classList.remove("motion-built");

    });

    return allTargets;

  }


  /* -------------------------------------------------------
     MOVE A CURSOR TO AN ELEMENT
     ------------------------------------------------------- */

  function moveMotionCursor(
    cursor,
    x,
    y,
    startX,
    startY,
    delay = 0
  ) {

    const animation = cursor.animate(

      [
        {
          transform:
            `translate3d(${startX}px, ${startY}px, 0) rotate(-9deg)`,
          opacity: 0
        },

        {
          transform:
            `translate3d(${(startX + x) / 2}px, ${(startY + y) / 2 - 38}px, 0) rotate(5deg)`,
          opacity: 1,
          offset: 0.62
        },

        {
          transform:
            `translate3d(${x}px, ${y}px, 0) rotate(0deg)`,
          opacity: 1
        }

      ],

      {
        duration: 620,
        delay: delay,
        easing: "cubic-bezier(.22, 1, .36, 1)",
        fill: "forwards"
      }

    );

    motionAnimations.add(animation);

    return animation.finished
      .catch(() => undefined)
      .finally(() => {
        motionAnimations.delete(animation);
      });

  }


  /* -------------------------------------------------------
     REVEAL ONE REAL WEBSITE ELEMENT
     ------------------------------------------------------- */

  async function assembleMotionTarget(
    target,
    cursor,
    cursorIndex,
    itemIndex,
    boundary
  ) {

    if (motionCancelled || !target.isConnected) {
      return;
    }

    const rect =
      target.getBoundingClientRect();

    const boundaryRect =
      boundary.getBoundingClientRect();

    const padding = 16;

    const destinationX = Math.max(
      boundaryRect.left + padding,
      Math.min(
        boundaryRect.right - padding - 18,
        rect.left + Math.min(rect.width * 0.5, 220)
      )
    );

    const destinationY = Math.max(
      18,
      Math.min(
        window.innerHeight - 80,
        rect.top + Math.min(rect.height * 0.5, 80)
      )
    );

    const startX =
      cursorIndex % 2 === 0
        ? boundaryRect.left + 12
        : boundaryRect.right - 38;

    const startY =
      cursorIndex % 3 === 0
        ? 18
        : window.innerHeight - 105;


    // Move cursor to the selected element.

    await moveMotionCursor(
      cursor,
      destinationX,
      destinationY,
      startX,
      startY,
      itemIndex * 55
    );

    if (motionCancelled) {
      return;
    }


    // Create a click ring.

    const ring =
      cursor.querySelector(".motion-cursor-ring");

    if (ring) {

      const ringAnimation = ring.animate(

        [
          {
            opacity: 0.95,
            transform: "scale(.35)"
          },
          {
            opacity: 0,
            transform: "scale(3.8)"
          }
        ],

        {
          duration: 380,
          easing: "ease-out"
        }

      );

      motionAnimations.add(ringAnimation);

      ringAnimation.finished
        .catch(() => undefined)
        .finally(() => {
          motionAnimations.delete(ringAnimation);
        });

    }


    // Reveal the actual website element.

    target.classList.remove("motion-pending");
    target.classList.add("motion-built");

    if (target.classList.contains("reveal-init")) {
      target.classList.add("is-revealed");
    }


    // Animate the element into its original location.

    const fromX =
      cursorIndex % 2 === 0 ? 28 : -28;

    const targetAnimation = target.animate(

      [
        {
          opacity: 0,
          transform:
            `translate3d(${fromX}px, 22px, 0) scale(.985)`,
          filter: "blur(5px)",
          clipPath: "inset(0 0 0 100%)"
        },

        {
          opacity: 1,
          transform: "translate3d(0, 0, 0) scale(1)",
          filter: "blur(0)",
          clipPath: "inset(0 0 0 0)"
        }

      ],

      {
        duration: 520,
        easing: "cubic-bezier(.22, 1, .36, 1)",
        fill: "both"
      }

    );

    motionAnimations.add(targetAnimation);

    await targetAnimation.finished.catch(() => undefined);

    targetAnimation.cancel();

    motionAnimations.delete(targetAnimation);

  }


  /* -------------------------------------------------------
     CLEANUP
     ------------------------------------------------------- */

  function clearMotionState(restoreScroll) {

    // Cancel unfinished pointer and element animations.

    motionAnimations.forEach(animation => {
      animation.cancel();
    });

    motionAnimations.clear();


    // Make sure no website elements remain hidden.

    document.querySelectorAll(
      ".motion-pending, .motion-built"
    ).forEach(element => {

      element.classList.remove(
        "motion-pending",
        "motion-built"
      );

      if (element.classList.contains("reveal-init")) {
        element.classList.add("is-revealed");
      }

    });


    // Remove the animation overlay.

    if (motionOverlay) {

      const overlayToRemove = motionOverlay;

      motionOverlay = null;

      overlayToRemove.classList.remove("is-visible");

      window.setTimeout(() => {
        overlayToRemove.remove();
      }, 430);

    }


    document.body.classList.remove("motion-is-running");

    motionRunning = false;


    // Restore the Motion button.

    if (motionButton) {

      motionButton.setAttribute(
        "aria-pressed",
        "false"
      );

      motionButton.innerHTML = `
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.9"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M4 19 9 5l3.2 7.1L19 9l-5 10-2.1-5.1L4 19Z" />
          <path d="m16 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" />
        </svg>

        <span>Motion</span>
      `;

    }


    // Return to the user's original scroll position.

    if (restoreScroll) {

      window.setTimeout(() => {

        window.scrollTo({
          top: originalMotionScroll,
          behavior: "smooth"
        });

      }, 80);

    }

  }


  /* -------------------------------------------------------
     STOP THE MOTION ANIMATION
     ------------------------------------------------------- */

  function stopMotionBuild() {

    if (!motionRunning) {
      return;
    }

    motionCancelled = true;

    clearMotionState(true);

  }


  /* -------------------------------------------------------
     START THE MOTION REBUILD
     ------------------------------------------------------- */

  async function startMotionBuild() {

    if (motionRunning) {
      return;
    }

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

      showToast(
        "Motion is disabled by your reduced-motion setting."
      );

      return;

    }

    motionRunning = true;
    motionCancelled = false;

    originalMotionScroll = window.scrollY;


    // Hide page targets until their cursors reach them.

    const allTargets = setMotionPending();


    // Create the visual overlay and cursors.

    motionOverlay = createMotionOverlay();

    const boundary =
      motionOverlay.querySelector(".motion-boundary");

    const cursors =
      Array.from(
        motionOverlay.querySelectorAll(".motion-cursor")
      );


    document.body.classList.add("motion-is-running");


    if (motionButton) {

      motionButton.setAttribute(
        "aria-pressed",
        "true"
      );

      motionButton.innerHTML =
        "<span>Running...</span>";

    }


    requestAnimationFrame(() => {

      if (motionOverlay) {
        motionOverlay.classList.add("is-visible");
      }

    });


    await motionWait(350);

    if (motionCancelled) {
      return;
    }


    // Start at the top and reconstruct the real page.

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    await motionWait(520);

    if (motionCancelled) {
      return;
    }


    // Process each page section in order.

    for (
      let stageIndex = 0;
      stageIndex < motionStages.length;
      stageIndex++
    ) {

      if (motionCancelled) {
        break;
      }

      const stage =
        motionStages[stageIndex];

      setMotionStatus(
        stage.label,
        stageIndex
      );


      // Scroll to the relevant section.

      if (stage.anchor && stageIndex > 0) {

        const y =
          stage.anchor.getBoundingClientRect().top +
          window.scrollY -
          92;

        window.scrollTo({
          top: Math.max(0, y),
          behavior: "smooth"
        });

        await motionWait(540);

        if (motionCancelled) {
          break;
        }

      }


      const targets =
        getMotionTargets(stage).filter(element =>
          element.classList.contains("motion-pending")
        );


      // Four cursors work together for each group of elements.

      for (
        let batchStart = 0;
        batchStart < targets.length;
        batchStart += 4
      ) {

        if (motionCancelled) {
          break;
        }

        const batch =
          targets.slice(batchStart, batchStart + 4);

        const jobs = batch.map((target, index) => {

          const cursorIndex =
            (batchStart + index + stageIndex) %
            cursors.length;

          return assembleMotionTarget(
            target,
            cursors[cursorIndex],
            cursorIndex,
            index,
            boundary
          );

        });

        await Promise.all(jobs);

      }

      await motionWait(130);

      if (motionCancelled) {
        break;
      }

    }


    if (motionCancelled) {
      return;
    }


    // Final completion status.

    setMotionStatus(
      "PORTFOLIO RECONSTRUCTION COMPLETE",
      motionStages.length - 1
    );


    // Fade out all cursors.

    cursors.forEach(cursor => {

      const fade = cursor.animate(
        [
          { opacity: 1 },
          { opacity: 0 }
        ],
        {
          duration: 250,
          fill: "forwards"
        }
      );

      motionAnimations.add(fade);

      fade.finished
        .catch(() => undefined)
        .finally(() => {
          motionAnimations.delete(fade);
        });

    });


    await motionWait(520);

    if (motionCancelled) {
      return;
    }


    // Ensure every real page target is visible after the overlay is removed.

    allTargets.forEach(element => {

      element.classList.remove("motion-pending");

      element.classList.add("motion-built");

      if (element.classList.contains("reveal-init")) {
        element.classList.add("is-revealed");
      }

    });


    clearMotionState(true);

  }


  /* -------------------------------------------------------
     MOTION BUTTON EVENT
     ------------------------------------------------------- */

  if (motionButton) {

    motionButton.addEventListener("click", () => {

      if (motionRunning) {

        stopMotionBuild();

      } else {

        startMotionBuild();

      }

    });

  }


  /* -------------------------------------------------------
     ESC KEY: STOP MOTION / CLOSE MODAL / CLOSE MENU
     ------------------------------------------------------- */

  document.addEventListener("keydown", event => {

    if (event.key === "Escape" && motionRunning) {
      stopMotionBuild();
    }

    if (
      event.key === "Escape" &&
      projectModal &&
      projectModal.classList.contains("is-open")
    ) {
      closeProjectModal();
    }

    if (
      event.key === "Escape" &&
      navLinks &&
      navLinks.classList.contains("open")
    ) {

      navToggle.classList.remove("open");
      navLinks.classList.remove("open");

      navToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  });

});
