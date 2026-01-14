<!-- NAMU — National Art Museum of Ukraine
  NAMU is a modern website for the main art museum of Ukraine.
  The project focuses on presenting current exhibitions and cultural events
  with an emphasis on responsive design, multilingualism, high performance
  and accessibility.

Live Preview
  You can watch the project live at the link:
    https://VictorKomara.github.io/namu/

Design Reference:
  https://www.figma.com/design/HL3XGt5ZatvJoYBhOaWY5x/museum-prototype?node-id=12431-2564&t=XrEXfmpNXcccZiRz-0

Technologies Used
  - HTML5 / SASS (BEM): For structure and styling using flex and grids.
  - JavaScript (ES6+): Modular script structure for
  language switching logic and interactive elements.
  - Parcel Bundler: As a tool for build automation, code minification,
  and asset optimization.
  - Lighthouse Audit: For constant auditing and achieving
  maximum quality indicators.


Getting Started
  To run the project locally, follow these steps:
  1. Clone the repository:
      `git clone https://github.com/VictorKomara/namu.git`

  2. Go to the project folder:
      `cd namu`

  3. Install dependencies:
      `npm install`
      # or
      `yarn install`

  4. Start the development server:
      `npm start`
      # or
      `yarn start`

Features
  - Multilingualism (i18n): Full support for four languages:
    English, German, French and Ukrainian.
    Content switching is implemented via JavaScript using data-key attributes
    without reloading the page.

  - Modern layout: Using BEM methodology, SASS mixins, and CSS Grid for flexible adaptability.

  - High performance: Lighthouse result — 97% on mobile devices.

  - Image optimization: Use of the `<picture>` tag and `.webp` format to minimize page weight.

  - SEO and Accessibility: Fixed the structure of the headings,
  added aria-label and semantic tags (<main>, <aside>) for 100% compliance with standards.

  - Responsive Design: The interface is fully adapted and tested for the following screen widths:
    320px (Mobile devices)
    768px (Tablets)
    1280px (Desktop monitors) -->

# 🏛 NAMU — National Art Museum of Ukraine
![Lighthouse Performance](https://img.shields.io/badge/Lighthouse-98%25-brightgreen)
![Accessibility](https://img.shields.io/badge/Accessibility-94%25-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

**NAMU** — is a modern website for the main art museum of Ukraine.
  The project focuses on presenting current exhibitions and cultural events
  with an emphasis on responsive design, multilingualism, high performance
  and accessibility.

🚀 **[Live Preview](https://VictorKomara.github.io/namu/)** | 🎨 **[Figma Design](https://www.figma.com/design/HL3XGt5ZatvJoYBhOaWY5x/museum-prototype?node-id=12431-2564)**

---

## 📸 Screenshots and Audit
<p align="center">
  <img src="./src/images/namu-heder.png" width="800" alt="Namu Heder">
  <img src="./src/images/lighthouse-result.png" width="800" alt="Lighthouse Result">
</p>

---

## ✨ Features

* 🌐 **Multilingualism (i18n):** Full support for four languages:
    English, German, French and Ukrainian.
    Content switching is implemented via JavaScript using data-key attributes
    without reloading the page.
* ⚡ **High performance:** Lighthouse result — 98% on mobile devices.
* 🖼 **Image optimization:** Use of the `<picture>` tag and `.webp` format to minimize page weight.
* ♿ **Accessibility:** 100% compliance with standards (semantic tags, ARIA-labels).

---

## 🛠 Technologies (Stack)

| Technology | Description |
| :--- | :--- |
| **HTML5 / SASS** | For structure and styling using flex and grids |
| **JavaScript (ES6+)** | Modular script structure for language switching logic and interactive elements |
| **Parcel** | As a tool for build automation, code minification, and asset optimization |
| **PostCSS** | Autoprefixers and CSS optimization |
| **Lighthouse Audit** | For constant auditing and achieving maximum quality indicators |

---

## 📱 Responsive Design (Breakpoints)

The interface is fully adapted and tested for the following screen widths:
* `320px` — Mobile 📱
* `768px` — Tablets 📲
* `1280px` — Desktops 💻

---

## 🚀 Getting Started

To run the project locally, follow these steps:
1. **Clone the repository:**
```bash
git clone https://github.com/VictorKomara/namu.git
```

2. **Go to the project folder**
```bash
cd namu
```

3. **Install dependencies**
```bash
npm install
```

4. **Start the development server**
```bash
npm start
```
---

## 🌐 Implementing multilingualism (i18n Implementation)

The language switching system is built on modular JavaScript without the use of third-party libraries:

1. **Data structure:** Texts for all 4 languages ​​(EN, DE, FR, UA) are stored as constant objects, where each element has its own unique key.
2. **HTML markup:** Elements to be translated are marked with a special attribute `data-key`.
3. **Switching logic:**
  * The script tracks the user's language selection.
  * The function iterates through all elements with `data-key` and replaces their text content with the corresponding value from the dictionary.
  * The state of the selected language is stored in `localStorage` so that the settings are not reset when the page is refreshed.


---

## 📫 Contacts and Feedback
The project was developed as part of my learning journey in web development. I am always open to constructive criticism and interesting suggestions!


GitHub: [@VictorKomara](https://github.com/VictorKomara)

Project: [NAMU — National Art Museum of Ukraine](https://VictorKomara.github.io/namu/)


---

## 📄 License
This project is distributed under the MIT license. You are free to use the code for learning or your own projects.
