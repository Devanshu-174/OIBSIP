# Degree — Temperature Converter

**Oasis Infobyte Web Development and Designing Internship (OIBSIP)** · Level 1 · Task 3 · **Devanshu Kumawat**

## Objective

Create a responsive tool that converts temperatures between Celsius, Fahrenheit, and Kelvin with clear results and input validation.

## Features

- Numeric input accepts positive, negative, and decimal values.
- Source-unit selector for Celsius, Fahrenheit, and Kelvin.
- Convert button, Enter-key form submission, and reset with input focus restoration.
- Three visually distinct results, always formatted to two decimal places.
- Rejects empty, invalid, non-finite, overflowing, and below-absolute-zero values.
- Validation runs as the value or unit changes. Correcting the input removes the error and editing clears stale results.
- Accessible labels, focus styles, error alerts, and a live result summary.
- Reference-point buttons and an expandable formula explanation.
- Responsive interface, reduced-motion support, and fully local assets.

## Technology stack

HTML5, CSS3, and vanilla JavaScript. No framework, package installation, or build step.

## Folder structure

```text
WebDev-L1-TemperatureConverter/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── degree.svg
│   ├── chevron.svg
│   ├── desktop.png
│   ├── tablet.png
│   └── mobile.png
└── README.md
```

## Installation and execution

Download or clone the repository and open `index.html` directly in a browser with JavaScript enabled. Alternatively, use VS Code Live Server. The folder is independent of the other internship projects.

## Conversion logic

`convertTemperature(rawValue, sourceUnit)` is a pure function that checks the input and returns Celsius, Fahrenheit, and Kelvin values without modifying the page.

| Conversion | Formula |
| --- | --- |
| Celsius to Fahrenheit | (C × 9/5) + 32 |
| Fahrenheit to Celsius | (F − 32) × 5/9 |
| Celsius to Kelvin | C + 273.15 |
| Kelvin to Celsius | K − 273.15 |

The code uses division by 1.8 for Fahrenheit to Celsius, equivalent to multiplying by 5/9. Fahrenheit to Kelvin uses `(F + 459.67) / 1.8` to avoid a tiny negative floating-point artifact at absolute zero.

Validation happens before conversion. Lower bounds are −273.15°C, −459.67°F, and 0 K. Intermediate values retain precision; only displayed results are rounded. The formatting function prevents negative zero and keeps two decimals, including for large finite values. Conversions exceeding JavaScript's numeric range are rejected.

The submit handler updates all results and the accessible summary. Editing rechecks the new value against the selected unit’s minimum. Reset clears the value, restores Celsius, clears results, and returns keyboard focus to the input.

## Design and customization

The two-panel layout separates input from results and stacks on narrow screens. Blue, orange, and violet distinguish the scales without relying on color alone. Change the CSS variables in `style.css` to adjust the palette.

Try converting 0°C, 100°C, −40°F, and 0 K. Enter −1 K, then switch to Celsius to see the validation update immediately.

## Screenshots

| Desktop · 1440 px | Tablet · 768 px | Phone · 390 px |
| --- | --- | --- |
| [<img src="assets/desktop.png" alt="Desktop layout" width="470">](assets/desktop.png) | [<img src="assets/tablet.png" alt="Tablet layout" width="236">](assets/tablet.png) | [<img src="assets/mobile.png" alt="Phone layout" width="128">](assets/mobile.png) |

## Validation

Tested 12 reference conversions, round trips, lower bounds on all three scales, invalid and overflowing inputs, rounding, and reset. Chrome checks at 320, 390, 768, and 1440 pixels covered empty submissions, incorrect Kelvin values, unit changes, valid conversions, and reset.

## Live demo

Open `index.html` locally and choose **Freezing water** or **Boiling water** to try a reference conversion.

## Developer

[Devanshu Kumawat](https://github.com/Devanshu-174) · Computer Engineering Student and Full-Stack Developer
