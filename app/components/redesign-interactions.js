function mountContactBurst(listen) {
  const contactPanel = document.querySelector(".contact-burst");
  const contactToggle = contactPanel.querySelector("summary");
  let hoverPreview = false;
  listen(contactPanel, "pointerenter", (event) => {
    if (
      event.pointerType !== "mouse" ||
      !matchMedia("(hover:hover)").matches ||
      contactPanel.open
    )
      return;
    hoverPreview = true;
    contactPanel.open = true;
  });
  listen(contactPanel, "pointerleave", () => {
    if (hoverPreview && !contactPanel.contains(document.activeElement))
      contactPanel.open = false;
    hoverPreview = false;
  });
  listen(contactToggle, "click", (event) => {
    if (!hoverPreview) return;
    hoverPreview = false;
    if (event.detail > 0) event.preventDefault();
  });
}

function mountHome(listen) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const hero = document.querySelector(".hero");
  const dash = document.querySelector("#dash");
  function resetTilt() {
    dash.style.removeProperty("--rx");
    dash.style.removeProperty("--ry");
  }
  listen(hero, "pointermove", (event) => {
    if (motion.matches || event.pointerType === "touch") return;
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    dash.style.setProperty("--ry", x * 33 + "deg");
    dash.style.setProperty("--rx", -y * 24 + "deg");
  });
  listen(hero, "pointerleave", resetTilt);
  const stack = document.querySelector("#stack");
  const layers = [...stack.querySelectorAll(".layer")];
  const caption = document.querySelector("#stack-caption");
  const stackToggle = document.querySelector("#stack-toggle");
  let frame = 0;
  let manualProgress = null;
  let progress = 1;
  function updateStack() {
    frame = 0;
    stackToggle.hidden = motion.matches;
    if (motion.matches) {
      manualProgress = null;
      stack.classList.remove("manual");
      caption.textContent = "The four layers of management reporting";
      layers.forEach((layer) => layer.style.removeProperty("--pose"));
      return;
    }
    const { top } = stack.getBoundingClientRect();
    const scrollProgress = Math.min(
      1,
      Math.max(0, (innerHeight * 0.57 - top) / (innerHeight * 0.43)),
    );
    progress = manualProgress ?? scrollProgress;
    caption.textContent =
      manualProgress === null
        ? "Scroll or use the button to separate the four layers."
        : manualProgress === 1
          ? "The four reporting layers are separated."
          : "The four reporting layers are stacked.";
    stackToggle.textContent =
      progress >= 0.85 ? "Stack layers" : "Separate layers";
    const compact = stack.clientWidth < 440;
    layers.forEach((layer, index) => {
      const step = index - 1.5;
      const x = (index % 2 ? 1 : -1) * progress * (compact ? 15 : 30);
      const y = step * (13 + progress * (compact ? 76 : 113));
      const z = -index * 15 * (1 - progress);
      const pitch = 55 - progress * 42;
      const yaw = -22 + progress * (index % 2 ? 36 : 9);
      const roll = -13 + progress * (index % 2 ? 18 : 7);
      layer.style.setProperty(
        "--pose",
        `translate3d(${x}px,${y}px,${z}px) rotateX(${pitch}deg) rotateY(${yaw}deg) rotateZ(${roll}deg)`,
      );
    });
  }
  function queueFrame() {
    if (!frame) frame = requestAnimationFrame(updateStack);
  }
  listen(window, "scroll", queueFrame, { passive: true });
  listen(window, "resize", queueFrame);
  listen(motion, "change", () => {
    resetTilt();
    queueFrame();
  });
  listen(stackToggle, "click", () => {
    manualProgress = progress >= 0.85 ? 0 : 1;
    stack.classList.add("manual");
    updateStack();
  });
  updateStack();
  const range = document.querySelector("#reveal");
  const comparison = document.querySelector("#compare");
  function updateComparison() {
    comparison.style.setProperty("--reveal", range.value + "%");
    range.setAttribute(
      "aria-valuetext",
      range.value +
        "% spreadsheet, " +
        (100 - Number(range.value)) +
        "% dashboard",
    );
  }
  listen(range, "input", updateComparison);
  document.querySelectorAll("[data-reveal]").forEach((button) =>
    listen(button, "click", () => {
      range.value = button.dataset.reveal;
      updateComparison();
    }),
  );
  updateComparison();
  return () => cancelAnimationFrame(frame);
}

function mountAbout(listen) {
  const contactPanel = document.querySelector(".contact-options");
  listen(contactPanel, "pointerenter", (event) => {
    if (event.pointerType === "mouse" && matchMedia("(hover:hover)").matches)
      contactPanel.open = true;
  });
}

function mountServices(listen) {
  function openLinkedService() {
    const service = document.getElementById(location.hash.slice(1));
    if (service?.matches("details.service-detail")) service.open = true;
  }
  listen(window, "hashchange", openLinkedService);
  openLinkedService();

  mountContactBurst(listen);
}

function mountUpdates(listen) {
  mountContactBurst(listen);

  const newsTrack = document.querySelector("#news-track");
  const newer = document.querySelector("#news-newer");
  const older = document.querySelector("#news-older");
  function updateNewsControls() {
    newer.disabled = newsTrack.scrollLeft <= 2;
    older.disabled =
      newsTrack.scrollLeft >= newsTrack.scrollWidth - newsTrack.clientWidth - 2;
  }
  function moveNews(direction) {
    const [first, second] = newsTrack.children;
    const step = second.offsetLeft - first.offsetLeft;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";
    newsTrack.scrollBy({ left: direction * step, behavior });
  }
  listen(newer, "click", () => moveNews(-1));
  listen(older, "click", () => moveNews(1));
  listen(newsTrack, "scroll", updateNewsControls, { passive: true });
  listen(window, "resize", updateNewsControls);
  updateNewsControls();
}

const pages = {
  home: mountHome,
  about: mountAbout,
  services: mountServices,
  testimonials: mountContactBurst,
  updates: mountUpdates,
  contact: mountContactBurst,
};

export function mountRedesign(page) {
  const controller = new AbortController();
  const listen = (target, name, callback, options) =>
    target.addEventListener(name, callback, {
      ...options,
      signal: controller.signal,
    });
  const cleanup = pages[page](listen);
  return () => {
    controller.abort();
    cleanup?.();
  };
}
