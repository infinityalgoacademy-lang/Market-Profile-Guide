# Market Profile Guide (TPO)

A professional, visual guide to **TPO (Time Price Opportunity)** and **Market Profile** — built to explain how auction markets form value, how to read profile structure, and how to turn that context into a disciplined trading process.

> Educational project by **InfinityAlgorithm** — ABDERRACHID HAFSI.

## Overview

Most charts show *where* price went. Market Profile shows *where price was accepted*.

This guide walks through the core Market Profile framework in a clean, structured format, including:

- how a TPO profile is built
- how to read **POC, Value Area (VAH/VAL), Initial Balance, tails, and single prints**
- how to interpret profile shapes and day types
- how to use acceptance/rejection and value migration for context
- practical chart examples and a daily reading checklist

## What's Inside

The site is organized as a complete learning flow:

1. **Overview** — What TPO is and why time-at-price matters
2. **Construction** — How profile letters/periods are built (interactive demo)
3. **Key Components** — POC, Value Area, Initial Balance, range extension, tails, single prints
4. **By the Numbers** — Core conventions, metrics, and an illustrative session snapshot
5. **Profile Shapes** — D, P, b, and double-distribution structures
6. **Day Types** — Normal, Normal Variation, Trend, Double Distribution, Neutral, Non-Trend (interactive)
7. **Charts Explained** — Annotated chart examples, worked trend-day read, poor high/naked POC, TPO vs Volume Profile vs candles
8. **Application** — Context-first trading framework, open types, and setup playbooks
9. **Reference** — Glossary, daily checklist, common mistakes, FAQ, and advanced concepts

## Key Features

- **Professional visual layout** with a responsive, desktop-first design
- **Interactive profile builder** (step-by-step period demo)
- **Interactive day-type explorer** with context/conviction meters
- **Chart-based explanations** (anatomy, acceptance vs rejection, value migration, worked example)
- **Practical reference tools** (glossary, checklist, mistakes, FAQ)
- **Accessible UI touches** (skip link, focus styles, semantic sections, reduced-motion support)
- **Lightweight static site** — no framework or build step required

## Tech Stack

- **HTML5** — content and structure
- **CSS3** — styling, layout, responsive design
- **Vanilla JavaScript** — UI interactions (nav, demos, reveal behavior)

## Run Locally

Because this is a static site, you can run it with any simple local server.

### Option 1: Python (recommended)

```bash
cd /Users/oz/Documents/TPO
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### Option 2: Open the file directly

You can also open `index.html` directly in a browser, but using a local server is the cleaner way to preview.

## Project Structure

```text
.
├── index.html      # Main page content and sections
├── styles.css      # Visual design and responsive layout
├── script.js       # Interactive behavior (nav, demos, UI effects)
├── favicon.ico     # Site icon
└── README.md       # Project documentation
```

## Customization

If you want to adapt this guide:

- Edit content/sections in `index.html`
- Adjust colors, spacing, and layout in `styles.css`
- Update interactive behavior (profile demo / day-type data) in `script.js`
- Replace branding/credits in the hero and footer inside `index.html`

## Credits

**Market Profile by InfinityAlgorithm**  
**ABDERRACHID HAFSI**

## Disclaimer

This project is for **educational purposes only**.  
Nothing in this guide is financial advice. Trading involves risk, and you are responsible for your own decisions.
