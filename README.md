# matrix-ui
Overview

matrix-ui is a modular Bootstrap-based admin dashboard UI theme designed for structured, scalable, and reusable interface development.

It provides:

Modular CSS architecture

Layout system (navbar, cards, grids, surfaces)

Utility classes

State styling (success, warning, danger)

Component styling (tables, forms, dropdowns, modals, etc.)

Chart.js integration support

Architecture

The CSS structure follows a layered modular approach:

static/
  css/
    base.css
    layout.css
    layout-theme.css
    cards.css
    tables.css
    forms.css
    navbar.css
    states.css
    utilities.css
    ...
Layers

Base Layer – typography, reset, root variables

Layout Layer – grid, containers, spacing

Component Layer – cards, buttons, forms, tables

State Layer – color states and semantic classes

Utility Layer – small reusable helpers

Features

Glassmorphism-style card surfaces

Clean spacing hierarchy

Typography system

Responsive layout

Dark-theme ready foundation

Easily extendable for light/dark toggle

Designed for Flask / backend template integration

Usage

Include required CSS files:

<link rel="stylesheet" href="static/css/base.css">
<link rel="stylesheet" href="static/css/layout.css">
<link rel="stylesheet" href="static/css/cards.css">

Include Bootstrap JS bundle if needed:

<script src="static/js/bootstrap.bundle.min.js"></script>
Philosophy

matrix-ui focuses on:

Clean separation of concerns

Reusability across dashboards

Avoiding inline styling

Maintainable theme architecture

Backend-friendly template integration

Roadmap

Light theme toggle

Component documentation page

Theme customization variables

Chart.js styling presets

NPM packaging (future)

Author

Developed by Vinamra Tiwari