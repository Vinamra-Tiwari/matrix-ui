/* =====================================================
   OPTURA THEME — Bootstrap Auto-Init + Theme Toggle
   Handles:
     1. Bootstrap component init (tooltips, popovers, toasts)
     2. Light / dark mode toggle with localStorage persistence
     3. Chart theme updates (if window.revenueChart exists)

   NOTE: All sidebar collapse logic lives in layout.js only.
         Do NOT add sidebar listeners here.
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ── 1. BOOTSTRAP COMPONENT INIT ── */

  const tooltips = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltips.forEach((el) => new bootstrap.Tooltip(el));

  const popovers = document.querySelectorAll('[data-bs-toggle="popover"]');
  popovers.forEach((el) => new bootstrap.Popover(el));

  const toastEls = document.querySelectorAll(".toast");
  toastEls.forEach((el) => {
    const toast = new bootstrap.Toast(el);
    if (el.classList.contains("show")) toast.show();
  });


  /* ── 2. THEME TOGGLE ── */

  const app         = document.querySelector(".app");
  const toggleBtn   = document.querySelector(".theme-toggle");

  if (!app || !toggleBtn) return; // exit if no app shell or toggle button on this page

  let isLight = localStorage.getItem("optura-theme") === "light";

  // Apply saved preference on load
  applyTheme(isLight, false); // false = no animation on first load

  toggleBtn.addEventListener("click", () => {
    isLight = !isLight;
    applyTheme(isLight, true);
    localStorage.setItem("optura-theme", isLight ? "light" : "dark");
  });


  /* ── APPLY THEME ── */

  function applyTheme(light, animate) {
    app.classList.toggle("light", light);
    toggleBtn.textContent = light ? "☀️" : "🌙";

    // Update chart if it exists on this page
    if (window.revenueChart) {
      updateChartTheme(light);
    }

    // Optionally add a body class too for pages
    // where content lives outside .app
    document.body.classList.toggle("theme-light", light);
  }


  /* ── UPDATE CHART.JS THEME ──
     Called whenever the theme switches.
     Expects window.revenueChart to be set by the page.
     Pages that don't have a chart simply skip this.
  ── */

  function updateChartTheme(light) {
    const c = window.revenueChart;
    if (!c) return;

    const gridColor    = light ? "rgba(0,0,0,0.06)"      : "rgba(255,255,255,0.04)";
    const tickColor    = light ? "rgba(110,106,96,0.8)"   : "rgba(150,148,140,0.7)";
    const legendColor  = light ? "rgba(110,106,96,0.8)"   : "rgba(150,148,140,0.8)";
    const tooltipBg    = light ? "rgba(255,255,255,0.97)" : "rgba(18,18,24,0.95)";
    const tooltipTitle = light ? "rgb(140,100,5)"         : "rgb(235,190,60)";
    const tooltipBody  = light ? "rgb(22,20,14)"          : "rgb(240,238,230)";
    const targetLine   = light ? "rgba(0,0,0,0.14)"       : "rgba(255,255,255,0.12)";
    const lineColor    = light ? "rgba(180,130,10,0.9)"   : "rgba(218,165,32,0.9)";
    const pointColor   = light ? "rgb(160,110,5)"         : "rgb(235,190,60)";

    // Rebuild gradient
    const ctx = c.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 240);
    if (light) {
      g.addColorStop(0, "rgba(180,130,10,0.18)");
      g.addColorStop(1, "rgba(180,130,10,0.0)");
    } else {
      g.addColorStop(0, "rgba(218,165,32,0.3)");
      g.addColorStop(1, "rgba(218,165,32,0.0)");
    }

    // Update chart options
    c.options.scales.x.grid.color  = gridColor;
    c.options.scales.y.grid.color  = gridColor;
    c.options.scales.x.ticks.color = tickColor;
    c.options.scales.y.ticks.color = tickColor;

    c.options.plugins.tooltip.backgroundColor = tooltipBg;
    c.options.plugins.tooltip.titleColor      = tooltipTitle;
    c.options.plugins.tooltip.bodyColor       = tooltipBody;
    c.options.plugins.legend.labels.color     = legendColor;

    // Update dataset styles
    c.data.datasets[0].backgroundColor      = g;
    c.data.datasets[0].borderColor          = lineColor;
    c.data.datasets[0].pointBackgroundColor = pointColor;
    c.data.datasets[1].borderColor          = targetLine;

    c.update();
  }

});