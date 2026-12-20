# XPECTO Intro

Boom Beach themed intro for the XPECTO website. White clouds cover the screen, the XPECTO title flashes and fades, the clouds drift apart, and the view zooms in on the main island.

## Run

```bash
npm install
npm run dev
```

## Files

- `src/intro/intro.jsx`: intro component and animation timeline
- `src/intro/intro.css`: styles
- `src/intro/Islands.jsx`: main island and small islands
- `src/intro/sceneConfig.js`: island positions, sizes and image sources

## Usage

```jsx
<IntroScene onIntroComplete={() => {}} />
```

`onIntroComplete` runs when the zoom ends or the intro is skipped.

## Built with

React, Vite, GSAP