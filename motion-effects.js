(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const motion = window.Motion;
  const animatedCards = new WeakSet();
  const hoverCards = new WeakSet();
  let lenisTicker = null;
  let scrollRefreshQueued = false;

  const cardSelector = [
    ".practice-sheet",
    ".subject-row",
    ".book-feature",
    ".question-sheet",
    ".question-map",
    "#quiz-results:not([hidden])",
    ".kisi-group",
    ".material-nav-button",
    ".material-reading",
    ".source-row"
  ].join(",");

  function startLenis() {
    if (reduceMotion.matches || window.lenis || !window.Lenis) return;
    try {
      const lenis = new window.Lenis({
        duration: 0.85,
        smoothWheel: true,
        anchors: true,
        allowNestedScroll: true,
        autoRaf: !(gsap && ScrollTrigger)
      });
      window.lenis = lenis;

      if (gsap && ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        lenis.on("scroll", ScrollTrigger.update);
        lenisTicker = time => lenis.raf(time * 1000);
        gsap.ticker.add(lenisTicker);
        gsap.ticker.lagSmoothing(0);
      }
    } catch {
      window.lenis = undefined;
    }
  }

  function splitHeadingWords(heading) {
    const text = (heading.innerText || heading.textContent).replace(/\s+/g, " ").trim();
    heading.setAttribute("aria-label", text);
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(node => {
      const parts = node.nodeValue.match(/\s+|[^\s]+/g) || [];
      const fragment = document.createDocumentFragment();
      parts.forEach(part => {
        if (/^\s+$/.test(part)) {
          fragment.append(document.createTextNode(part));
          return;
        }
        const word = document.createElement("span");
        word.className = "title-word";
        word.setAttribute("aria-hidden", "true");
        word.textContent = part;
        fragment.append(word);
      });
      node.replaceWith(fragment);
    });
  }

  function animateHeading(heading) {
    if (!heading || reduceMotion.matches || !gsap || !ScrollTrigger) return;
    if (!heading.querySelector(".title-word")) splitHeadingWords(heading);
    if (heading.dataset.motionTitleReady === "true") return;

    const words = heading.querySelectorAll(".title-word");
    if (!words.length) return;
    try {
      heading.dataset.motionTitleReady = "true";
      gsap.from(words, {
        autoAlpha: 0,
        y: 16,
        filter: "blur(3px)",
        duration: 0.46,
        stagger: 0.065,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: heading,
          start: "top 88%",
          once: true
        }
      });
    } catch {
      delete heading.dataset.motionTitleReady;
      gsap.set(words, { clearProps: "all" });
    }
  }

  function animateCard(card) {
    if (!motion || !motion.animate || !motion.inView || reduceMotion.matches) return;

    if (!animatedCards.has(card)) {
      animatedCards.add(card);
      motion.inView(card, element => {
        if (reduceMotion.matches) return;
        motion.animate(element, { opacity: [0, 1], y: [14, 0] }, {
          duration: 0.46,
          ease: [0.16, 1, 0.3, 1]
        });
      }, { amount: 0.08 });
    }

    if (!hoverCards.has(card) && motion.hover && card.matches(":hover") === false) {
      hoverCards.add(card);
      motion.hover(card, element => {
        if (reduceMotion.matches) return;
        const enter = motion.animate(element, { scale: 1.008, y: -2 }, {
          duration: 0.18,
          ease: [0.16, 1, 0.3, 1]
        });
        return () => {
          enter.stop();
          motion.animate(element, { scale: 1, y: 0 }, {
            duration: 0.16,
            ease: [0.16, 1, 0.3, 1]
          });
        };
      });
    }
  }

  function refresh(view) {
    if (reduceMotion.matches) return;
    const screen = document.querySelector(`[data-screen="${view}"]`);
    if (!screen || screen.hidden) return;

    animateHeading(screen.querySelector("h1"));
    screen.querySelectorAll(cardSelector).forEach(animateCard);
    if (ScrollTrigger && !scrollRefreshQueued) {
      scrollRefreshQueued = true;
      requestAnimationFrame(() => {
        scrollRefreshQueued = false;
        ScrollTrigger.refresh();
      });
    }
  }

  function handleMotionPreferenceChange(event) {
    if (event.matches) {
      if (window.lenis) {
        if (gsap && lenisTicker) gsap.ticker.remove(lenisTicker);
        window.lenis.destroy();
        window.lenis = undefined;
      }
      if (ScrollTrigger) ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      if (gsap) {
        gsap.killTweensOf(document.querySelectorAll(".title-word"));
        gsap.set(document.querySelectorAll(".title-word"), { clearProps: "all" });
      }
      document.querySelectorAll("h1").forEach(heading => delete heading.dataset.motionTitleReady);
      return;
    }

    startLenis();
    const activeScreen = document.querySelector(".screen.is-active");
    if (activeScreen) {
      const heading = activeScreen.querySelector("h1");
      if (heading) delete heading.dataset.motionTitleReady;
      refresh(activeScreen.dataset.screen);
    }
  }

  startLenis();
  window.studyMotion = { refresh };
  reduceMotion.addEventListener?.("change", handleMotionPreferenceChange);

  const activeScreen = document.querySelector(".screen.is-active");
  if (activeScreen) refresh(activeScreen.dataset.screen);
})();
