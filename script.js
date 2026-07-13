// Lightweight utilities for a static GitHub Pages site.
document.addEventListener("DOMContentLoaded", function () {
  setCurrentYear();
  setUpVideoPlaceholder();
  setUpRevealAnimation();
});

function setCurrentYear() {
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
}

function setUpVideoPlaceholder() {
  const iframe = document.querySelector("iframe[data-youtube-embed]");
  const shell = document.querySelector("[data-video-shell]");

  if (!iframe || !shell) return;

  const embedUrl = iframe.getAttribute("data-youtube-embed");

  if (embedUrl && embedUrl.trim().length > 0) {
    iframe.setAttribute("src", embedUrl.trim());
    shell.classList.add("has-video");
  } else {
    iframe.removeAttribute("src");
    shell.classList.remove("has-video");
  }
}

function setUpRevealAnimation() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("visible");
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
  });
}
