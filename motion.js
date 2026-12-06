
(() => {

  // The current HTML already contains the Motion button.
  // Keep a fallback in case it is removed from the markup later.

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

    motionButton.setAttribute("aria-pressed", "false");

    motionButton.innerHTML = "<span>Motion</span>";

    navActions.insertBefore(
      motionButton,
      navActions.firstChild
    );

  }


  // ─── 1. MOTION REBUILD SETTINGS ──────────────────────────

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


  // ─── 2. WEBSITE CONSTRUCTION STAGES ──────────────────────
  //
  // Each stage targets real elements from the current website.
  // The animation creates visual copies of these elements.
  // The original website remains hidden but unchanged.
  //

  const motionStages = [

    {
      label: "NAVIGATION / STRUCTURE",
      anchor: document.querySelector(".navbar"),

      selectors: [
        ".nav-brand",
        ".nav-links li",
        ".nav-actions > button",
        ".nav-actions > a"
      ],

      fixedHeader: true
    },

    {
      label: "HERO / PERSONAL IDENTITY",
      anchor: document.getElementById("home"),

      selectors: [
        ".hero-portrait-wrap",
        ".hero-eyebrow",
        ".hero-headline",
        ".hero-typewriter-wrap",
        ".hero-bio",
        ".hero-metrics-grid",
        ".hero-ctas"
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
        ".skills-categories-grid .skill-cat-card"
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
        ".contact-card-item",
        ".contact-form-panel"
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


  // ─── 3. WAIT HELPER ──────────────────────────────────────

  function motionWait(milliseconds) {

    return new Promise(resolve => {
      window.setTimeout(resolve, milliseconds);
    });

  }


  // ─── 4. TRACK ACTIVE ANIMATIONS ─────────────────────────

  function trackMotionAnimation(animation) {

    motionAnimations.add(animation);

    return animation.finished
      .catch(() => undefined)
      .finally(() => {
        motionAnimations.delete(animation);
      });

  }


  function cancelMotionAnimations() {

    motionAnimations.forEach(animation => {

      try {
        animation.cancel();
      } catch (error) {
        // Ignore an animation that has already been removed.
      }

    });

    motionAnimations.clear();

  }


  // ─── 5. CREATE THE MOTION OVERLAY ────────────────────────

  function createMotionOverlay() {

    const overlay =
      document.createElement("div");

    overlay.className = "motion-overlay";

    overlay.setAttribute("role", "status");
    overlay.setAttribute("aria-live", "polite");

    overlay.innerHTML = `

      <div
        class="motion-boundary"
        aria-hidden="true"
      ></div>

      <div class="motion-stage-label">
        MULTI-POINTER PORTFOLIO RECONSTRUCTION
      </div>

      <div class="motion-hud">

        <div class="motion-hud-copy">

          <span class="motion-hud-kicker">
            LIVE ASSEMBLY SEQUENCE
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

          <span
            class="motion-counter"
            id="motionCounter"
          >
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


    // Stop button.

    const stopButton =
      overlay.querySelector("#motionStop");

    stopButton.addEventListener(
      "click",
      stopMotionBuild
    );

    return overlay;

  }


  // ─── 6. UPDATE PROGRESS AND STATUS ──────────────────────

  function setMotionStatus(label, stageIndex) {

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
        `${String(stageIndex + 1).padStart(2, "0")} / ${String(motionStages.length).padStart(2, "0")}`;

    }

    if (progress) {

      progress.style.width =
        `${((stageIndex + 1) / motionStages.length) * 100}%`;

    }

  }


  // ─── 7. FIND REAL WEBSITE ELEMENTS ───────────────────────

  function getMotionTargets(stage) {

    const targets = [];

    stage.selectors.forEach(selector => {

      document.querySelectorAll(selector).forEach(element => {

        const rect =
          element.getBoundingClientRect();

        if (
          !targets.includes(element) &&
          !element.closest(".project-modal") &&
          getComputedStyle(element).display !== "none" &&
          rect.width > 0 &&
          rect.height > 0
        ) {

          targets.push(element);

        }

      });

    });

    return targets;

  }


  // ─── 8. COPY THE VISUAL STYLE OF AN ELEMENT ──────────────
  //
  // The fragment is a visual copy, not a second interactive
  // version of the website. IDs are removed to avoid duplicates.
  //

  function copyComputedStyleTree(source, clone) {

    const sourceNodes = [
      source,
      ...source.querySelectorAll("*")
    ];

    const cloneNodes = [
      clone,
      ...clone.querySelectorAll("*")
    ];

    const count = Math.min(
      sourceNodes.length,
      cloneNodes.length
    );


    for (let index = 0; index < count; index++) {

      const sourceNode =
        sourceNodes[index];

      const cloneNode =
        cloneNodes[index];

      const computed =
        window.getComputedStyle(sourceNode);


      // Copy the full computed style.

      for (
        let propertyIndex = 0;
        propertyIndex < computed.length;
        propertyIndex++
      ) {

        const property =
          computed.item(propertyIndex);

        cloneNode.style.setProperty(
          property,
          computed.getPropertyValue(property)
        );

      }


      // The original webpage is hidden while rebuilding.
      // Every fragment must explicitly be visible.

      cloneNode.style.setProperty(
        "visibility",
        "visible",
        "important"
      );


      // Scroll reveal elements must appear in the copies.

      if (
        sourceNode.classList &&
        sourceNode.classList.contains("reveal-init")
      ) {

        cloneNode.style.setProperty(
          "opacity",
          "1",
          "important"
        );

        cloneNode.style.setProperty(
          "transform",
          "none",
          "important"
        );

        cloneNode.style.setProperty(
          "filter",
          "none",
          "important"
        );

      }


      // Avoid duplicate IDs in the overlay.

      if (sourceNode.id) {
        cloneNode.removeAttribute("id");
      }


      // The visual copies must not be interactive.

      if (
        cloneNode.tagName === "A" ||
        cloneNode.tagName === "BUTTON" ||
        cloneNode.tagName === "INPUT" ||
        cloneNode.tagName === "TEXTAREA"
      ) {

        cloneNode.setAttribute(
          "tabindex",
          "-1"
        );

      }

    }


    // Remove executable scripts from the clone.

    clone.querySelectorAll("script").forEach(script => {
      script.remove();
    });


    // Make the cloned root match the measured box.

    const rect =
      source.getBoundingClientRect();

    clone.style.setProperty(
      "position",
      "relative",
      "important"
    );

    clone.style.setProperty(
      "width",
      `${rect.width}px`,
      "important"
    );

    clone.style.setProperty(
      "height",
      `${rect.height}px`,
      "important"
    );

    clone.style.setProperty(
      "max-width",
      "none",
      "important"
    );

    clone.style.setProperty(
      "margin",
      "0",
      "important"
    );

    clone.style.setProperty(
      "opacity",
      "1",
      "important"
    );

    clone.style.setProperty(
      "visibility",
      "visible",
      "important"
    );

    clone.style.setProperty(
      "transform",
      "none",
      "important"
    );

    clone.style.setProperty(
      "filter",
      "none",
      "important"
    );

    clone.style.setProperty(
      "animation",
      "none",
      "important"
    );

    clone.style.setProperty(
      "transition",
      "none",
      "important"
    );

    return rect;

  }


  // ─── 9. CREATE ONE MOVING PAGE FRAGMENT ──────────────────

  function createMotionFragment(target) {

    const rect =
      target.getBoundingClientRect();

    const shell =
      document.createElement("div");

    shell.className = "motion-fragment-shell";

    shell.style.left = `${rect.left}px`;
    shell.style.top = `${rect.top}px`;

    shell.style.width = `${rect.width}px`;
    shell.style.height = `${rect.height}px`;


    // Create a visual copy of the actual element.

    const clone =
      target.cloneNode(true);

    copyComputedStyleTree(target, clone);

    shell.appendChild(clone);

    motionOverlay.appendChild(shell);

    return {
      shell,
      rect
    };

  }


  // ─── 10. CURSOR START POSITIONS ──────────────────────────

  function getCursorStart(index) {

    const height =
      window.innerHeight;

    const boundary =
      motionOverlay.querySelector(".motion-boundary");

    const rect =
      boundary.getBoundingClientRect();

    const left =
      rect.left + 18;

    const right =
      rect.right - 42;

    const center =
      (left + right) / 2;

    const lower =
      Math.max(80, height - 170);


    // Keep every cursor inside the animation boundary.

    const starts = [

      { x: left, y: 18 },

      { x: right, y: 18 },

      { x: left, y: lower },

      { x: right, y: lower },

      { x: center, y: 12 },

      { x: center, y: lower }

    ];

    return starts[index % starts.length];

  }


  // ─── 11. CURSOR + FRAGMENT ANIMATION ─────────────────────

  async function animateCursorAndFragment(
    target,
    cursor,
    cursorIndex,
    delay
  ) {

    if (
      motionCancelled ||
      !target.isConnected
    ) {
      return null;
    }


    // Create a visual copy at the element's actual position.

    const { shell, rect } =
      createMotionFragment(target);


    const destinationX =
      rect.left + rect.width * 0.5 - 1;

    const destinationY =
      rect.top + Math.min(rect.height * 0.5, 90);

    const start =
      getCursorStart(cursorIndex);


    // Cursor travels towards the real element.

    const cursorAnimation = cursor.animate(

      [

        {
          transform:
            `translate3d(${start.x}px, ${start.y}px, 0) rotate(-9deg)`,
          opacity: 0
        },

        {
          transform:
            `translate3d(${(start.x + destinationX) / 2}px, ${(start.y + destinationY) / 2 - 42}px, 0) rotate(5deg)`,
          opacity: 1,
          offset: 0.62
        },

        {
          transform:
            `translate3d(${destinationX}px, ${destinationY}px, 0) rotate(0deg)`,
          opacity: 1
        }

      ],

      {
        duration: 680,
        delay: delay,
        easing: "cubic-bezier(.22, 1, .36, 1)",
        fill: "forwards"
      }

    );


    // Fragment starts offset and flies into its actual position.

    const offsetX =
      cursorIndex % 2 === 0
        ? -Math.min(150, window.innerWidth * 0.16)
        : Math.min(150, window.innerWidth * 0.16);

    const offsetY =
      cursorIndex % 3 === 0
        ? 95
        : -85;


    const fragmentAnimation = shell.animate(

      [

        {
          transform:
            `translate3d(${offsetX}px, ${offsetY}px, 0) scale(.88) rotate(${cursorIndex % 2 === 0 ? -2 : 2}deg)`,
          opacity: 0
        },

        {
          transform:
            "translate3d(0, 0, 0) scale(1) rotate(0deg)",
          opacity: 1
        }

      ],

      {
        duration: 720,
        delay: delay,
        easing: "cubic-bezier(.22, 1, .36, 1)",
        fill: "forwards"
      }

    );


    const cursorPromise =
      trackMotionAnimation(cursorAnimation);

    const fragmentPromise =
      trackMotionAnimation(fragmentAnimation);


    await Promise.all([
      cursorPromise,
      fragmentPromise
    ]);


    if (motionCancelled) {

      shell.remove();

      return null;

    }


    // Small click ripple when the cursor reaches its element.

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
            transform: "scale(3.6)"
          }

        ],

        {
          duration: 380,
          easing: "ease-out"
        }

      );

      trackMotionAnimation(ringAnimation);

    }

    return shell;

  }


  // ─── 12. PAGE SCROLLING DURING RECONSTRUCTION ────────────

  function scrollToPosition(top) {

    window.scrollTo(
      0,
      Math.max(0, top)
    );

  }


  async function bringTargetIntoView(
    target,
    currentFragments,
    fixedHeader
  ) {

    if (fixedHeader) {
      return;
    }

    const rect =
      target.getBoundingClientRect();

    const topLimit = 82;

    const bottomLimit =
      window.innerHeight - 155;

    const isOutside =
      rect.top < topLimit ||
      rect.bottom > bottomLimit;

    if (!isOutside) {
      return;
    }


    // Remove previous viewport fragments before scrolling.

    await fadeMotionFragments(currentFragments);

    currentFragments.length = 0;


    const absoluteTop =
      rect.top + window.scrollY;

    scrollToPosition(
      absoluteTop - topLimit
    );

    await motionWait(180);

  }


  // ─── 13. FADE PREVIOUS FRAGMENTS ─────────────────────────

  async function fadeMotionFragments(fragments) {

    if (
      !fragments ||
      fragments.length === 0
    ) {
      return;
    }

    const animations = fragments.map(fragment => {

      if (!fragment.isConnected) {
        return Promise.resolve();
      }

      const animation = fragment.animate(

        [

          {
            opacity: 1,
            filter: "blur(0px)",
            transform: "translate3d(0,0,0) scale(1)"
          },

          {
            opacity: 0,
            filter: "blur(3px)",
            transform: "translate3d(0,-12px,0) scale(.985)"
          }

        ],

        {
          duration: 260,
          easing: "ease-in",
          fill: "forwards"
        }

      );

      return trackMotionAnimation(animation).then(() => {
        fragment.remove();
      });

    });

    await Promise.all(animations);

    fragments.length = 0;

  }


  // ─── 14. RUN ONE CONSTRUCTION STAGE ──────────────────────

  async function runMotionStage(
    stage,
    stageIndex,
    cursors
  ) {

    if (motionCancelled) {
      return;
    }

    setMotionStatus(
      stage.label,
      stageIndex
    );


    // Move to the section before rebuilding its elements.

    if (
      stage.anchor &&
      !stage.fixedHeader
    ) {

      const anchorRect =
        stage.anchor.getBoundingClientRect();

      scrollToPosition(
        anchorRect.top + window.scrollY - 92
      );

      await motionWait(180);

    }


    const targets =
      getMotionTargets(stage);

    let targetIndex = 0;

    const currentFragments = [];


    while (
      targetIndex < targets.length &&
      !motionCancelled
    ) {

      const target =
        targets[targetIndex];


      await bringTargetIntoView(
        target,
        currentFragments,
        Boolean(stage.fixedHeader)
      );


      if (motionCancelled) {
        break;
      }


      // Run up to four cursors at the same time
      // when their targets share the visible area.

      const batch = [target];


      for (
        let nextIndex = targetIndex + 1;
        nextIndex < targets.length &&
        batch.length < 4;
        nextIndex++
      ) {

        const candidate =
          targets[nextIndex];

        const rect =
          candidate.getBoundingClientRect();

        const visible =
          rect.top >= 55 &&
          rect.bottom <= window.innerHeight - 145 &&
          rect.width > 0 &&
          rect.height > 0;

        if (visible) {

          batch.push(candidate);

        } else {

          break;

        }

      }


      const shells = await Promise.all(

        batch.map((element, index) => {

          const cursorIndex =
            (targetIndex + index + stageIndex) %
            cursors.length;

          return animateCursorAndFragment(
            element,
            cursors[cursorIndex],
            cursorIndex,
            index * 95
          );

        })

      );


      shells.forEach(shell => {

        if (shell) {
          currentFragments.push(shell);
        }

      });


      targetIndex += batch.length;

      await motionWait(160);

    }


    if (!motionCancelled) {
      await motionWait(260);
    }

    await fadeMotionFragments(currentFragments);

  }


  // ─── 15. RESTORE THE MOTION BUTTON ───────────────────────

  function restoreMotionButton() {

    if (!motionButton) {
      return;
    }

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


  // ─── 16. FINISH AND CLEAN UP ─────────────────────────────

  function finishMotionBuild(restoreScroll = true) {

    cancelMotionAnimations();

    const overlay =
      motionOverlay;

    motionOverlay = null;


    // Restore the real site and original scroll position.

    if (restoreScroll) {
      scrollToPosition(originalMotionScroll);
    }


    document.body.classList.remove(
      "motion-is-running"
    );

    motionRunning = false;

    restoreMotionButton();


    // Fade out the reconstruction stage.

    if (overlay) {

      overlay.classList.remove("is-visible");

      window.setTimeout(() => {
        overlay.remove();
      }, 440);

    }

  }


  // ─── 17. STOP BUTTON / ESCAPE ────────────────────────────

  function stopMotionBuild() {

    if (!motionRunning) {
      return;
    }

    motionCancelled = true;

    finishMotionBuild(true);

  }


  // ─── 18. START THE MOTION REBUILD ────────────────────────

  async function startMotionBuild() {

    if (motionRunning) {
      return;
    }


    // Make sure the separate Motion stylesheet is ready.

    await (
      window.PORTFOLIO_MOTION_CSS_READY ||
      Promise.resolve()
    );


    if (motionRunning) {
      return;
    }


    // Respect the visitor's reduced-motion setting.

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    if (!motionButton) {
      return;
    }


    motionRunning = true;
    motionCancelled = false;

    originalMotionScroll = window.scrollY;


    // Create the reconstruction stage.

    motionOverlay =
      createMotionOverlay();

    const cursors = Array.from(
      motionOverlay.querySelectorAll(".motion-cursor")
    );


    document.body.classList.add(
      "motion-is-running"
    );


    motionButton.setAttribute(
      "aria-pressed",
      "true"
    );

    motionButton.innerHTML =
      "<span>Running...</span>";


    requestAnimationFrame(() => {

      if (motionOverlay) {
        motionOverlay.classList.add("is-visible");
      }

    });


    await motionWait(420);

    if (motionCancelled) {
      return;
    }


    // Begin at the top of the actual portfolio.

    scrollToPosition(0);

    await motionWait(180);


    // Rebuild each page section in sequence.

    for (
      let stageIndex = 0;
      stageIndex < motionStages.length;
      stageIndex++
    ) {

      if (motionCancelled) {
        break;
      }

      await runMotionStage(
        motionStages[stageIndex],
        stageIndex,
        cursors
      );

    }


    if (motionCancelled) {
      return;
    }


    // Final completion status.

    setMotionStatus(
      "PORTFOLIO RECONSTRUCTION COMPLETE",
      motionStages.length - 1
    );

    const progress =
      document.getElementById("motionProgress");

    if (progress) {
      progress.style.width = "100%";
    }


    // Fade out the cursors.

    const cursorFades = cursors.map(cursor => {

      const animation = cursor.animate(

        [
          { opacity: 1 },
          { opacity: 0 }
        ],

        {
          duration: 260,
          fill: "forwards"
        }

      );

      return trackMotionAnimation(animation);

    });


    await Promise.all(cursorFades);

    await motionWait(350);


    // Bring the real, interactive website back.

    if (!motionCancelled) {
      finishMotionBuild(true);
    }

  }


  // ─── 19. CONNECT THE MOTION BUTTON ───────────────────────

  if (motionButton) {

    motionButton.addEventListener("click", () => {

      if (motionRunning) {

        stopMotionBuild();

      } else {

        startMotionBuild();

      }

    });

  }


  // ─── 20. ESCAPE KEY ──────────────────────────────────────

  document.addEventListener("keydown", event => {

    if (
      event.key === "Escape" &&
      motionRunning
    ) {
      stopMotionBuild();
    }

  });

})();
