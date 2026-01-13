NAMU — National Art Museum of Ukraine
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

  - Image optimization: Use of the <picture> tag and .webp format to minimize page weight.

  - SEO and Accessibility: Fixed the structure of the headings,
  added aria-label and semantic tags (<main>, <aside>) for 100% compliance with standards.

  - Responsive Design: The interface is fully adapted and tested for the following screen widths:
    320px (Mobile devices)
    768px (Tablets)
    1280px (Desktop monitors)
