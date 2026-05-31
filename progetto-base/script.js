const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");
const mobileNavClose = document.getElementById("mobileNavClose");

const injectMobileServicesSlider = () => {
  if (document.getElementById("mobile-services-slider-style")) return;

  const style = document.createElement("style");
  style.id = "mobile-services-slider-style";
  style.textContent = `
    @media (max-width: 768px) {
      .services {
        overflow-x: hidden;
      }

      .services .section-head {
        margin-bottom: 36px;
      }

      .services-grid {
        display: flex;
        gap: 16px;
        overflow-x: auto;
        overflow-y: hidden;
        scroll-snap-type: x proximity;
        scroll-padding-left: 5%;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-x pan-y;
        overscroll-behavior-x: contain;
        margin-left: -5%;
        margin-right: -5%;
        padding: 4px 5% 18px;
        scrollbar-width: none;
        -ms-overflow-style: none;
      }

      .services-grid::-webkit-scrollbar {
        display: none;
      }

      .service-card {
        flex: 0 0 min(78vw, 340px);
        min-width: min(78vw, 340px);
        scroll-snap-align: start;
        scroll-snap-stop: normal;
        padding: 30px 24px;
        transform: translateZ(0);
      }

      .service-card:hover {
        transform: none;
      }
    }
  `;

  document.head.appendChild(style);
};

injectMobileServicesSlider();

const closeMobileNav = () => {
  mobileNav.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
};

window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  },
  { passive: true }
);

hamburger.addEventListener("click", () => {
  mobileNav.classList.add("open");
  hamburger.setAttribute("aria-expanded", "true");
});

mobileNavClose.addEventListener("click", closeMobileNav);
mobileNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMobileNav();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileNav();
  }
});

const revealEls = document.querySelectorAll(".reveal");
const revealVisibleNow = () => {
  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();

    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      el.classList.add("visible");
    }
  });
};

if ("IntersectionObserver" in window) {
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => revealObs.observe(el));
  window.setTimeout(revealVisibleNow, 180);
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

const reviewsTrack = document.getElementById("reviewsTrack");

if (reviewsTrack) {
  const originalCards = [...reviewsTrack.children];

  originalCards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.classList.add("review-card-clone");
    clone.setAttribute("aria-hidden", "true");
    clone.removeAttribute("role");
    reviewsTrack.appendChild(clone);
  });

  const updateReviewsMarquee = () => {
    const gap = Number.parseFloat(window.getComputedStyle(reviewsTrack).columnGap) || 0;
    const shift = originalCards.reduce((total, card) => {
      return total + card.getBoundingClientRect().width;
    }, 0) + gap * originalCards.length;
    const duration = Math.max(58, shift / 22);

    reviewsTrack.style.setProperty("--reviews-shift", `${shift}px`);
    reviewsTrack.style.setProperty("--reviews-duration", `${duration}s`);
  };

  updateReviewsMarquee();
  reviewsTrack.classList.add("is-marquee-ready");
  window.addEventListener("resize", updateReviewsMarquee, { passive: true });
}
