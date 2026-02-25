document.addEventListener("DOMContentLoaded", () => {
  const app     = document.querySelector(".app");
  const toggles = document.querySelectorAll(".sidebar-toggle");

  const isMobile = () => window.innerWidth <= 992;

  toggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
      if (isMobile()) {
        // Mobile: slide in/out via sidebar-open
        app.classList.toggle("sidebar-open");
      } else {
        // Desktop: collapse to icon rail via collapsed
        app.classList.toggle("collapsed");
      }
    });
  });

  // Close sidebar on mobile when clicking the overlay
  const overlay = document.querySelector(".sidebar-overlay");
  if (overlay) {
    overlay.addEventListener("click", () => {
      app.classList.remove("sidebar-open");
    });
  }

  // Clean up stale classes on resize
  window.addEventListener("resize", () => {
    if (!isMobile()) {
      app.classList.remove("sidebar-open");
    } else {
      app.classList.remove("collapsed");
    }
  });
});