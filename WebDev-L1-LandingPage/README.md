# Northstar Studio — Landing Page

**Oasis Infobyte Web Development and Designing Internship (OIBSIP)**  
Level 1 · Task 1 · **Devanshu Kumawat**

## Objective

Introduce Northstar Studio, a fictional web design and development studio. Visitors can explore three services, read about the design process, and contact the developer.

## Features

- Sticky navigation to Home, Features, About, and Contact.
- Hero with two working section links and an original local SVG illustration.
- Three service cards and an introduction explaining the studio concept.
- Contact button that opens an email to Devanshu Kumawat. The footer reserves space for GitHub and LinkedIn links.
- Flexible layouts for mobile, tablet, and desktop, keyboard focus styles, a skip link, and reduced-motion support.

## Technology stack

HTML5 and CSS3. No JavaScript, frameworks, remote fonts, or build dependencies.

## Folder structure

```text
WebDev-L1-LandingPage/
├── index.html
├── style.css
├── assets/
│   └── images/
│       ├── northstar.svg
│       ├── workspace.svg
│       ├── desktop.png
│       ├── tablet.png
│       └── mobile.png
└── README.md
```

## Run locally

Download or clone the repository, then open `index.html` in a browser. Alternatively, open this folder with VS Code Live Server. Each asset uses a relative path, so the project also works as a standalone folder.

## Design and customization

The dark green and lime palette connects the page to the Northstar identity. CSS variables at the top of `style.css` control the colors. Grid arranges the hero and services; media queries stack them on smaller screens. The mobile navigation wraps without needing JavaScript. Native fragment links provide smooth scrolling.

Edit the copy and email link in `index.html`. The two SVG files are editable source artwork. The PNG files document the layout and are only used in this README.

## Screenshots

| Desktop · 1440 px | Tablet · 768 px | Mobile · 390 px |
| --- | --- | --- |
| [<img src="assets/images/desktop.png" alt="Desktop view with side-by-side hero and three service cards" width="470">](assets/images/desktop.png) | [<img src="assets/images/tablet.png" alt="Tablet view with compact navigation and services" width="236">](assets/images/tablet.png) | [<img src="assets/images/mobile.png" alt="Phone view with vertically stacked services" width="128">](assets/images/mobile.png) |

## Validation

Reviewed Chrome renders at 320, 390, 768, and 1440 CSS pixels. Checked local assets, unique IDs, section anchors, the email destination, and reduced-motion styles. The page runs offline. Sending email requires a configured email client.

## Live demo

Open [index.html](index.html) locally to explore the site. A hosted demo is not yet available.

## Developer

[Devanshu Kumawat](mailto:devanshukumawat@gmail.com) · Computer Engineering Student and Full-Stack Developer
