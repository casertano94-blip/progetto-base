const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");
const mobileNavClose = document.getElementById("mobileNavClose");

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
