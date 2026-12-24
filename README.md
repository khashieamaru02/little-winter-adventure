# A Little Winter Adventure

A small, illustrated winter date invitation made with React, Vite, Framer Motion, and Lucide. The invitation is available in Mongolian and English, with a language picker on both the opening screen and the main page. Each landscape illustration is drawn inline, so the page does not rely on image services, external APIs, or music.

## Run it

```sh
npm ci
npm run dev
```

Make a production build and preview it with `npm run build` and `npm run preview`.

## Publish with GitHub Pages

Push this project to the `main` branch of its GitHub repository. In repository settings, set Pages source to **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds the site and publishes `dist` on each push.

## Invitation details

The invitation is set for Saturday, December 26, 2026, at 07:00 in Ulaanbaatar time (UTC+08:00), meeting at Ulaan Khuaran Bus Stop. The clothing reminder says “Дулаан явбал 1000 лан” in Mongolian. Edit the appointment date in `src/App.jsx` to update the countdown.
