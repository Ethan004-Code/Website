(function () {
  "use strict";

  function initializeAOS() {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 900,
        easing: "ease-out-quart",
        once: true,
        offset: 80
      });
    }
  }

  function initializeGSAP() {
    if (typeof gsap === "undefined") {
      return;
    }

    const animateHomepage = () => {
      const timeline = gsap.timeline();

      timeline
        .from(".navbar", {
          y: -40,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out"
        })
        .from(
          ".identity-title",
          {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out"
          },
          "-=0.2"
        )
        .from(
          ".identity-sub",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
          },
          "-=0.4"
        )
        .from(
          ".btn-primary",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out"
          },
          "-=0.5"
        )
        .from(
          ".scroll-hint",
          {
            opacity: 0,
            duration: 0.6
          },
          "-=0.4"
        );
    };

    if (document.readyState === "complete") {
      animateHomepage();
    } else {
      window.addEventListener("load", animateHomepage, { once: true });
    }
  }

  function initializeYear() {
    const yearElement = document.getElementById("year");

    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }

  function initializeLightbox() {
    const images = Array.from(
      document.querySelectorAll("main img:not([data-no-lightbox])")
    );

    if (images.length === 0) {
      return;
    }

    if (document.querySelector(".lightbox-overlay")) {
      return;
    }

    const overlay = document.createElement("div");
    overlay.className = "lightbox-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Enlarged image");

    const inner = document.createElement("div");
    inner.className = "lightbox-inner";

    const enlargedImage = document.createElement("img");
    enlargedImage.alt = "";

    const closeButton = document.createElement("button");
    closeButton.className = "lightbox-close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close enlarged image");
    closeButton.innerHTML = "&times;";

    inner.appendChild(enlargedImage);
    overlay.appendChild(inner);
    overlay.appendChild(closeButton);
    document.body.appendChild(overlay);

    let previouslyFocusedElement = null;

    function openLightbox(image) {
      previouslyFocusedElement = document.activeElement;

      enlargedImage.src = image.currentSrc || image.src;
      enlargedImage.alt = image.alt || "Enlarged portfolio image";

      overlay.classList.add("open");
      document.body.classList.add("lightbox-open");
      closeButton.focus();
    }

    function closeLightbox() {
      overlay.classList.remove("open");
      document.body.classList.remove("lightbox-open");
      enlargedImage.removeAttribute("src");

      if (previouslyFocusedElement) {
        previouslyFocusedElement.focus();
      }
    }

    images.forEach((image) => {
      image.classList.add("zoomable-image");
      image.setAttribute("tabindex", "0");
      image.setAttribute("role", "button");
      image.setAttribute(
        "aria-label",
        `Open larger image: ${image.alt || "portfolio image"}`
      );

      image.addEventListener("click", () => {
        openLightbox(image);
      });

      image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(image);
        }
      });
    });

    closeButton.addEventListener("click", closeLightbox);

    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && overlay.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  function initializeWebsite() {
    initializeAOS();
    initializeGSAP();
    initializeYear();
    initializeLightbox();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeWebsite);
  } else {
    initializeWebsite();
  }
})();