# Birthday Surprise Website (Static / Vercel Ready)

A single-screen, mobile-first romantic birthday surprise website built with pure HTML, CSS, and JavaScript — ready to deploy directly to **Vercel** (or any static hosting).

## Project Structure

- `index.html` — Pure static HTML page.
- `config.js` — Centralized configuration (`previewMode`, `herName`, `yourName`, `birthdayDate`, `music`, `tabs`, `letter`, `memories`, `reasons`, `cake`).
- `assets/css/style.css` — Single-screen blush/rose-gold glassmorphism styling, cake & candle animations, and responsive rules.
- `assets/js/app.js` — Countdown lock (`< 2027-01-02 00:00:00+07:00`), auto-unlock, audio unlock, vinyl player, single-screen tab switching, cherry blossom & confetti canvas, typewriter letter, Polaroid lightbox, surprise jar, and cake interaction.
- `assets/audio/` — Place your background music file here as `song.mp3`.
- `assets/images/` — Place your photos here and update their paths/captions/dates in `config.js`.

## Deploy to Vercel

1. Push this folder to a GitHub/GitLab/Bitbucket repository (or run `npx vercel` inside this folder).
2. Vercel will automatically detect it as a static site and serve `index.html`.
3. Before sharing, make sure `previewMode: false` in `config.js` so your girlfriend only sees the Countdown Lock Screen until **January 2, 2027 (00:00 WIB)**.
4. To preview the unlocked tabs locally, temporarily set `previewMode: true` in `config.js` and open `index.html` (or run `npx serve .`).
