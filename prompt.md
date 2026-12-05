PROJECT: Pixel-Perfect Static Website Replica — VBSPU Results Portal

1. Project Objective

Build a highly accurate, pixel-by-pixel visual replica of the following existing website:

Reference URL:
https://vbspuresult.org.in/Home/VBSPU_Results

The goal is to reproduce the original page as closely as technically possible, rather than creating a redesigned, modernized, or loosely inspired version.

This must be a complete, production-ready static website that can be deployed directly to GitHub Pages using a custom domain.

You have permission to inspect the publicly accessible reference page and use its publicly available visual assets for this independent replica. Do not bypass authentication, access controls, or security restrictions.

Most important requirement: Visual accuracy takes priority over unnecessary design improvements.

Do not invent a new design. Do not modernize the original interface. Do not introduce unnecessary animations, gradients, shadows, cards, or decorative components that do not exist in the reference.

---

2. Mandatory Reference Website Inspection

Before writing any code, thoroughly inspect the reference website.

Open:

https://vbspuresult.org.in/Home/VBSPU_Results

Use your browser capabilities to inspect the actual rendered website.

Study the following:

A. Overall layout

- Page width and maximum content width.
- Header height and positioning.
- Main content alignment.
- Horizontal and vertical spacing.
- Margins and padding.
- Background colours.
- Borders, separators, and container dimensions.
- Footer positioning.

B. Header

Inspect and reproduce:

- University logo/emblem, if present.
- Hindi university name.
- English university name.
- University accreditation and government affiliation text.
- Font sizes, weights, colours, and alignment.
- Logo dimensions and spacing.
- Header background and borders.

C. Main content

Reproduce the exact visible content and hierarchy:

- Results
- Sem. Examination Result
- Session 2023-24
  - Even Semester
  - Odd Semester
- Session 2024-25
  - Even Semester
  - Odd Semester
- Session 2025-26
  - Even Semester
  - Odd Semester

Do not change the original wording, spelling, capitalization, or ordering.

Inspect the exact appearance of the session headings and semester links.

D. Footer

Reproduce the original copyright text, alignment, background, typography, and spacing.

E. Interactive elements

Inspect all six semester links.

Determine their actual destinations by examining the links and, where appropriate, opening them in separate browser tabs.

Do not invent destinations.

For the replica:

- Preserve the visual appearance of the links.
- Where a verified official destination exists, link to the original official destination.
- Do not create fake examination result pages or simulated student records.

F. Responsive behaviour

Inspect the website at these viewport sizes:

- Desktop: 1920 × 1080
- Laptop: 1366 × 768
- Tablet: 768 × 1024
- Mobile: 390 × 844
- Small mobile: 360 × 800

Observe how the original page behaves at each size.

The replica should reproduce the original responsive behaviour as closely as possible.

---

3. Technology Stack

Keep the project lightweight and completely static.

Preferred stack:

- HTML5
- CSS3
- Vanilla JavaScript (only where necessary)
- Google Fonts or locally available fonts, if required
- Bootstrap only if the reference demonstrably uses it and it helps reproduce the original layout.

Avoid:

- React, unless there is a compelling technical reason.
- Node.js backend.
- Express.
- MongoDB.
- PHP.
- Authentication systems.
- Unnecessary third-party dependencies.

The final website must work without any backend server.

Use semantic HTML and maintain clean, maintainable code.

---

4. Pixel-Perfect Design Requirements

This is the most important section.

I want the replica to look almost indistinguishable from the original reference website when both are viewed at the same viewport dimensions.

Pay particular attention to:

1. Exact font family and typography.
2. Font sizes and font weights.
3. Exac