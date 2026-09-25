# WebCraft

*"Master the language of the web."*

An interactive front-end web development learning hub covering HTML, CSS, and JavaScript — the three pillars of every website — with live, hands-on demos instead of just text. Pure HTML, CSS, and JavaScript, deployable straight to GitHub Pages.

## Features

- **Core Concepts** — tabbed HTML / CSS / JavaScript panels explaining key concepts with short code examples
- **Interactive Lab** — hands-on, live-editable demos:
  - **Live Preview Counter** — a button + counter demonstrating DOM updates
  - **RGB Color Mixer** — sliders that live-mix an RGB color and show its hex code
  - **Flexbox Builder** — buttons that toggle `justify-content` on a live flex container
  - **DOM Event Listener** — a box that logs click, mouseover, mouseout, double-click, and right-click events in real time
- **Quiz** — a 5-question multiple-choice quiz across HTML/CSS/JS with per-question feedback, explanations, running score, and a progress bar
- **Roadmap section** — suggested learning path
- **Polish** — custom cursor, scroll-reveal animations

## Tech stack

- Plain HTML, CSS, and vanilla JavaScript — no framework, no build step, no backend
- Fonts: Syne, Space Mono, DM Sans (Google Fonts)
- `IntersectionObserver` for scroll-reveal animations

## Project structure

```
index.html        # Page structure — hero, concepts, code demo, lab, quiz, roadmap
style.css           # All styling
app.js                # Custom cursor, scroll reveal, concept/editor tabs,
                        # lab widgets (counter, color mixer, flexbox builder,
                        # event logger), and the quiz engine
.github/workflows/
  static.yml           # GitHub Actions workflow — deploys to GitHub Pages on push to main
```

## Running locally

No build step or dependencies required — open `index.html` directly in a browser, or serve the folder with any static file server:

```bash
npx serve .
```

## Deployment

This repo ships with a GitHub Actions workflow (`.github/workflows/static.yml`) that deploys the whole repository to **GitHub Pages** automatically on every push to `main`. Enable GitHub Pages for the repo (Settings → Pages → Source: GitHub Actions) and it will deploy on the next push.

## Notes

- All quiz questions and lab widget behavior are hardcoded in `app.js` — to add more quiz questions, extend the `quizData` array; to add a new lab demo, add a matching section to `index.html` and its logic to `app.js`.
- There's no backend, user accounts, or score persistence — quiz score resets on reload.
