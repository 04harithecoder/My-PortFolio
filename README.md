<div align="center">

<!-- Monogram & Title -->
<img src="https://img.shields.io/badge/HV-HARIHARAN%20V-0B0B0F?style=for-the-badge&labelColor=FF5A1F" alt="HV — Hariharan V" height="36" />

# `A WEB </> DEVELOPER`

**Building meaningful digital experiences through code, creativity, and innovation.**  
*M.Sc. Software Systems (5-Year Integrated) · Coimbatore Institute of Technology*

<br />

<!-- Palette-Matched Tech & Aesthetic Badges -->
<p>
  <img src="https://img.shields.io/badge/HTML5-0B0B0F?style=for-the-badge&logo=html5&logoColor=FF5A1F" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-0B0B0F?style=for-the-badge&logo=css&logoColor=FF5A1F" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-0B0B0F?style=for-the-badge&logo=javascript&logoColor=FF5A1F" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Zero%20Dependencies-FF5A1F?style=for-the-badge&labelColor=14141A" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/A11y%20%26%20Reduced%20Motion-14141A?style=for-the-badge&labelColor=0B0B0F" alt="Accessible and Reduced Motion Ready" />
</p>

<p>
  <a href="#-design-system--palette">Design System</a> •
  <a href="#-interactive-architecture">Features</a> •
  <a href="#-my-stack">My Stack</a> •
  <a href="#-my-projects">Projects</a> •
  <a href="#-project-structure">Structure</a> •
  <a href="#-run-locally">Run Locally</a>
</p>

</div>

---

## ⚡ Overview

**`My-PortFolio`** (*suyavivaraththoguppu*) is a fast, dependency-free personal portfolio crafted with pure **HTML, CSS, and Vanilla JavaScript**. Designed around a high-contrast **obsidian-dark (`#0B0B0F`)** canvas and **electric orange (`#FF5A1F`)** neon accents, it pairs bold editorial typography with tactile, hardware-friendly micro-interactions.

> *"I learn by building."*

---

## 🎨 Design System & Palette

Every visual token in this repository is built around an intentional dark-mode hierarchy defined in [`css/style.css`](css/style.css) and extended across component stylesheets:

### Color Tokens

| Swatch | Hex | Token / Role | Where It's Used |
| :---: | :--- | :--- | :--- |
| ![#0B0B0F](https://img.shields.io/badge/%20-%230B0B0F?style=for-the-badge&color=0B0B0F) | `#0B0B0F` | `--bg` · Obsidian Canvas | Global page background, loader overlay, sticky nav backdrop (`rgba(11, 11, 15, 0.8)`) |
| ![#14141A](https://img.shields.io/badge/%20-%2314141A?style=for-the-badge&color=14141A) | `#14141A` | Card Surface | Elevated project card container background |
| ![#101015](https://img.shields.io/badge/%20-%23101015?style=for-the-badge&color=101015) | `#101015` | Media Base | Project thumbnail frame beneath radial orange spotlight |
| ![#26262E](https://img.shields.io/badge/%20-%2326262E?style=for-the-badge&color=26262E) | `#26262E` | Hairline Border | Subtle card framing & `#33333D` tag pill outlines |
| ![#FF5A1F](https://img.shields.io/badge/%20-%23FF5A1F?style=for-the-badge&color=FF5A1F) | `#FF5A1F` | `--accent` · Electric Orange | `HV` monogram, active wheel focus, CTA pills, scroll highlights, neon hover glows |
| ![#FFB089](https://img.shields.io/badge/%20-%23FFB089?style=for-the-badge&color=FFB089) | `#FFB089` | Shimmer Peak | Center highlight stop of the loader text shimmer gradient (paired with `#8A3410`) |
| ![#F5F5F5](https://img.shields.io/badge/%20-%23F5F5F5?style=for-the-badge&color=F5F5F5) | `#F5F5F5` | `--text` · Crisp Off-White | Primary headlines, lit statement words, skill tags |
| ![#9A9AA5](https://img.shields.io/badge/%20-%239A9AA5?style=for-the-badge&color=9A9AA5) | `#9A9AA5` | `--muted` · Cool Slate | Navigation links, metadata, project descriptions, interaction hints |

### Typography & Visual Language

```text
DISPLAY   ──▶  Anton (Google Fonts) · Uppercase · Fluid clamp(3rem, 7vw, 7rem) · 0.95 line-height
BODY / UI ──▶  Inter (400 / 500 / 600) · Crisp hierarchy · Clean spacing
EFFECTS   ──▶  backdrop-filter: blur(8px) · Dual drop-shadow neon portrait aura · Bottom alpha mask
```

---

## ⚙️ Interactive Architecture

<details open>
<summary><b>01 · Session-Aware Shimmer Loader</b> — <code>css/loader.css</code> &amp; <code>js/loader.js</code></summary>

- Plays **once per browser session** using `sessionStorage` (`loaderSeen`) and automatically bypasses itself when `prefers-reduced-motion: reduce` is active.
- Renders a live elapsed timer (`Loading 0.0s`), animated `#8A3410 → #FF5A1F → #FFB089` text shimmer, and progressive status steps (`Compiling the styles`, `Loading the projects`, `Warming up the neon`, `Almost ready`).
- **Click or tap anywhere** on the overlay to skip immediately.

</details>

<details open>
<summary><b>02 · Scroll-Lit Statement (WHO I AM)</b> — <code>css/about.css</code> &amp; <code>js/about.js</code></summary>

- Splits the bio statement and `<mark>` highlights into individual `.word` spans while keeping an accessible `aria-label` on the parent block.
- Smoothly illuminates words from muted (`#3A3A44` / `#5A2A14`) to full contrast (`#F5F5F5` / `#FF5A1F`) proportionally as the section travels through the viewport.

</details>

<details open>
<summary><b>03 · 3D-Style Looping Skills Wheel (MY STACK)</b> — <code>css/skills.css</code> &amp; <code>js/skills.js</code></summary>

- Interactive `requestAnimationFrame`-interpolated wheel with dynamic perspective tilt, depth blur, opacity falloff, and live category/index readouts (`01 / 09`).
- **4 ways to explore:**
  - **Mouse Drag** via Pointer Events (`setPointerCapture`)
  - **Click / Tap** any item to snap it into focus
  - **Keyboard Navigation** using <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd>
  - **Smart Auto-Drift** paused on hover, drag, hidden tab, or off-screen (`IntersectionObserver`)

</details>

<details open>
<summary><b>04 · Neon-Framed Project Showcase (MY PROJECTS)</b> — <code>css/projects.css</code></summary>

- Responsive 2-column grid (`1fr` below `800px`) with full-card clickable hit areas, subtle scale zoom, `#FF5A1F` border & glow transitions, and numbered `01`–`04` radial spotlight fallbacks when preview screenshots are absent.

</details>

---

## 🧰 My Stack

| Group | Technologies |
| :--- | :--- |
| **Frontend** | ![HTML](https://img.shields.io/badge/HTML-14141A?style=flat-square&logo=html5&logoColor=FF5A1F) ![CSS](https://img.shields.io/badge/CSS-14141A?style=flat-square&logo=css&logoColor=FF5A1F) ![JavaScript](https://img.shields.io/badge/JavaScript-14141A?style=flat-square&logo=javascript&logoColor=FF5A1F) ![React](https://img.shields.io/badge/React-14141A?style=flat-square&logo=react&logoColor=FF5A1F) |
| **Languages** | ![Java](https://img.shields.io/badge/Java-14141A?style=flat-square&logo=openjdk&logoColor=FF5A1F) ![Python](https://img.shields.io/badge/Python-14141A?style=flat-square&logo=python&logoColor=FF5A1F) |
| **Machine Learning** | ![Machine Learning](https://img.shields.io/badge/ML-14141A?style=flat-square&logo=tensorflow&logoColor=FF5A1F) |
| **Tools** | ![Git](https://img.shields.io/badge/Git-14141A?style=flat-square&logo=git&logoColor=FF5A1F) ![GitHub](https://img.shields.io/badge/GitHub-14141A?style=flat-square&logo=github&logoColor=FF5A1F) |

---

## 🚀 My Projects

| # | Project | Description | Tech Stack | Repository |
| :-: | :--- | :--- | :--- | :---: |
| **`01`** | **MEDAI** | *Medication Engagement & Dose Adherence Intelligence* — A healthcare app bridging the gap between prescribed medication routines and daily patient adherence. | `React` · `Python Django` · `MySQL` | [GitHub ↗](https://github.com/04harithecoder/Medical-Adherence-App) |
| **`02`** | **FREE COLOUR PICKER** | A free, lightweight web app for working with colours in an easy, interactive way. | `React` | [GitHub ↗](https://github.com/04harithecoder/colour-picker-hariharan) |
| **`03`** | **COLLEGE COMPLAINT SYSTEM** | Complaint registration with file attachments, real-time tracking, admin status updates, and automated student email notifications. | `HTML` · `CSS` · `Python Flask` · `MySQL` | [GitHub ↗](https://github.com/04harithecoder/College-Complaint-System) |
| **`04`** | **STUDENT MANAGEMENT SYSTEM** | A modern-interface desktop application backed by a MySQL database. | `Python` · `CustomTkinter` · `MySQL` | [GitHub ↗](https://github.com/04harithecoder/Student-Management-System) |

---

## 📂 Project Structure

```text
suyavivaraththoguppu/
├── index.html                  # Semantic single-page layout (Loader, Hero, About, Stack, Projects)
├── README.md                   # Project documentation
├── assets/
│   └── images/
│       └── me.webp             # Hero portrait (styled with #FF5A1F aura + bottom fade mask)
├── css/
│   ├── style.css               # Theme variables, reset, sticky glass nav, pill CTA & hero layout
│   ├── loader.css              # Shimmer intro overlay & step checklist animations
│   ├── about.css               # Scroll-lit statement & highlight typography
│   ├── skills.css              # 3D-style vertical wheel layout & responsive breakpoints
│   └── projects.css            # 2-column project grid, card hover glows & media frames
└── js/
    ├── main.js                 # Entry script
    ├── loader.js               # Session-gated timer, progress steps & skip handler
    ├── about.js                # Scroll-progress word illumination engine
    └── skills.js               # Physics-smoothed looping wheel (drag, click, keys & auto-drift)
```

> **Note:** `index.html` is pre-wired for optional project screenshots under `assets/images/projects/` (`medai.webp`, `colour-picker.webp`, `complaint-system.webp`, `student-management.webp`), gracefully falling back to the stylized `01`–`04` radial spotlight cards if an image is not present.

---

## 💻 Run Locally

No build tools, bundlers, or package installs are required:

```bash
# 1. Clone the repository
git clone https://github.com/04harithecoder/My-PortFolio.git
cd My-PortFolio

# 2. Open index.html directly, or serve locally:
python -m http.server 5500
```

Then visit `http://localhost:5500` in your browser.

---

<div align="center">

<sub>Designed &amp; built with focus on craft, contrast, and motion.</sub>

<br />

<a href="https://github.com/04harithecoder">
  <img src="https://img.shields.io/badge/Built%20by-Hariharan%20V%20(@04harithecoder)-0B0B0F?style=for-the-badge&logo=github&logoColor=FF5A1F&labelColor=14141A" alt="Built by Hariharan V" />
</a>

</div>
