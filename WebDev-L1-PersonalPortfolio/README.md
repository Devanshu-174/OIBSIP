# Devanshu Kumawat — Personal Portfolio

**Oasis Infobyte Web Development and Designing Internship** · Level 1 · Task 2

## Objective

Present my Computer Engineering background, software projects, and technical skills in a responsive digital résumé.

## Features

- Name, role, DK monogram, and direct links to projects and contact information.
- About and education sections focused on backend development and problem-solving.
- Four skill groups covering C++, Java, Python, HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, SQL, Git, and GitHub.
- Two project cards with CSS illustrations, descriptions, and technology stacks. The WanderLust card links to its public repository. Visitors can email me to request a demo or the MandiWatch 2.0 repository link.
- Smooth section navigation, a keyboard-accessible mobile menu, reduced-motion support, and email and GitHub links.

## Technology stack

HTML5, CSS3, and vanilla JavaScript. No frameworks, packages, remote fonts, or build step.

## Folder structure

```text
WebDev-L1-PersonalPortfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── images/
│   │   ├── avatar.svg
│   │   ├── desktop.png
│   │   ├── tablet.png
│   │   └── mobile.png
│   └── icons/
│       └── monogram.svg
└── README.md
```

## Installation and execution

Download or clone the repository and open this folder's `index.html` directly in a browser. Alternatively, use VS Code Live Server. The project works independently and uses relative local asset paths.

## Design and navigation

CSS Grid switches the skills layout from four columns to two and then one. Flexbox lets buttons and technology labels wrap on smaller screens. The project illustrations use CSS, so the page can load without a network connection.

Section links work with JavaScript disabled. When JavaScript is available, the mobile menu updates `aria-expanded`, closes after navigation or an outside click, and returns focus to its toggle on Escape. The footer year updates automatically.

## Screenshots

| Desktop · 1440 px | Tablet · 768 px | Phone · 390 px |
| --- | --- | --- |
| [<img src="assets/images/desktop.png" alt="Desktop layout" width="470">](assets/images/desktop.png) | [<img src="assets/images/tablet.png" alt="Tablet layout" width="236">](assets/images/tablet.png) | [<img src="assets/images/mobile.png" alt="Phone layout" width="128">](assets/images/mobile.png) |

## Validation

Checked the layout in Chrome at 320, 390, 768, and 1440 pixels. The phone checks covered opening the menu, closing it with Escape, and returning focus. Additional event checks covered link selection, outside clicks, and resizing to desktop.

## Live demo

Download the folder and open `index.html` to run the interactive demo locally.

## Developer

[Devanshu Kumawat](https://github.com/Devanshu-174) · [Email me](mailto:devanshukumawat@gmail.com)
