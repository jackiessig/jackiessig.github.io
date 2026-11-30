// Lightweight utilities for a static GitHub Pages site.
document.addEventListener("DOMContentLoaded", function () {
  setCurrentYear();
  setUpRevealAnimation();
});

function setCurrentYear() {
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
}

function setUpRevealAnimation() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealItems.forEach(function (item) {
      item.classList.remove("reveal-pending");
    });
    return;
  }

  const observer = new IntersectionObserver(function (entries, observerInstance) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observerInstance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function (item) {
    observer.observe(item);
    item.classList.add("reveal-pending");
  });
}
