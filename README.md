<div align="center">
  <img src="static/img/justblr-logo.png" alt="Matrix UI Logo" width="120" />
  <h1>Matrix UI</h1>
  <p><strong>A sleek, modern, and highly customizable UI component library with a premium aesthetic.</strong></p>

  [![License: MIT](https://img.shields.io/badge/License-MIT-gold.svg)](https://opensource.org/licenses/MIT)
  [![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3.svg)](https://getbootstrap.com/)
  [![CSS3](https://img.shields.io/badge/CSS-3-1572B6.svg)](https://developer.mozilla.org/en-US/docs/Web/CSS)
</div>

<br />

## 📖 Overview

**Matrix UI** is a meticulously crafted CSS framework designed for building rich, data-dense, and aesthetically premium web applications. Built on top of Bootstrap's robust foundation, it completely overhauls the visual language to offer stunning dark and light modes, "glassmorphism" effects, sophisticated typographic scales, and beautifully customized components right out of the box.

Whether you're building a dashboard, a SaaS platform, or a developer tool, Matrix UI provides the polish and structure needed to ship a world-class interface quickly.

---

## ✨ Features

- 🌓 **First-Class Theming**: Seamless Dark and Light modes engineered for optimal contrast and visual hierarchy.
- 🎨 **Premium Aesthetic**: Signature "Gold" accent colors paired with deep, elegant background surfaces (`surface-0` through `surface-3`).
- 🪟 **Glassmorphism Built-in**: Utilizes modern CSS backdrops (`blur`, `rgba`) to create stunning layered interfaces.
- 🧱 **Component Rich**: Extensive styling for buttons, cards, tables, forms, modals, tooltips, popovers, offcanvases, and more.
- ⚡ **Lightweight & Modular**: Component-based CSS structure (`@import`) allows you to include only what you need.
- 🛠 **Bootstrap Compatible**: Leverages the Bootstrap Grid and JavaScript utilities while providing a completely unique visual identity.

---

## 🚀 Quick Start

### 1. File Structure
Matrix UI is organized logically into atomic CSS modules. To get started, link the main `theme.css` in your HTML, which imports all underlying module dependencies.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Matrix UI App</title>
    
    <!-- Bootstrap Core (Included in static/css) -->
    <link rel="stylesheet" href="static/css/bootstrap.min.css">
    
    <!-- Matrix UI Theme -->
    <link rel="stylesheet" href="static/css/theme.css">
</head>
<body class="app dark"> <!-- Toggle 'light' or 'dark' class here -->
    
    <div class="container mt-5">
        <h1 class="text-strong">Welcome to Matrix UI</h1>
        <button class="btn btn-primary">Get Started</button>
    </div>

    <!-- Bootstrap & Matrix JS -->
    <script src="static/js/bootstrap.bundle.min.js"></script>
    <script src="static/js/layout.js"></script>
    <script src="static/js/theme.js"></script>
</body>
</html>
```

---

## 🎨 Design System

Matrix UI uses CSS Custom Properties (Variables) to allow seamless real-time theming.

### Color Tokens
Matrix UI introduces a semantic surface-level coloring system:
- `--bg-0` to `--bg-3`: Progressive surface layers for creating visual depth.
- `--gold-300` to `--gold-500`: The signature accent palette used for primary actions.
- Semantic colors (`--success`, `--danger`, `--warning`, `--info`) tuned for premium contrast.

### Typography & Spacing
Typography is fluid and utilizes distinct variable scales to maintain a consistent vertical rhythm. Utility classes ensure you can adjust spacing rapidly without writing custom CSS.

---

## 🧩 Components

Matrix UI restyles standard HTML/Bootstrap components with a unique flavor:

- **Cards**: Soft borders, subtle shadows, and distinct header/footer surfaces.
- **Buttons**: Re-engineered focus states, hover transitions, and custom semantic colors.
- **Forms**: Refined inputs with custom focus rings (`box-shadow: 0 0 0 3px rgba(...)`).
- **Tables**: Elegant data grids with custom hover and striped variants.
- **Navigation**: Topbars, sidebars, offcanvases, and dropdowns with smooth animations.
- **Feedback**: Alerts, Badges, Modals, Toasts, Tooltips, and Popovers built for clarity.

---

## 💻 Developer Setup

If you wish to modify Matrix UI locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/Vinamra-Tiwari/matrix-ui.git
   ```
2. Open the project in your favorite IDE.
3. Serve the directory using a local web server (e.g., Live Server, Python HTTP Server).
   ```bash
   npx serve .
   ```
4. Modify individual component files inside `static/css/` and see changes reflect instantly via `theme.css`.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/Vinamra-Tiwari/matrix-ui/issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
<p align="center">
  Built with ❤️ by <a href="https://github.com/Vinamra-Tiwari">Vinamra Tiwari</a>
</p>
