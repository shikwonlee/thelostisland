# JEOLEE: THE LOST ADVENTURE

A fan-made 2D tropical Match-3 adventure puzzle game inspired by Jeo Ong and Gehlee Danca, featuring 10 chapters (100 playable levels and 10 bosses), Taglish/English cutscenes, Kilig Hype & Fever bursts, customizable chibi outfits, daily rewards/missions, Memory Album, and an interactive Web Audio soundtrack.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run preview
```

## Option 1: Publish with Vercel (Recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
3. Click **Deploy** (`vercel.json` automatically configures Vite, `npm run build`, and `dist`).
4. No environment variables or database setup are required—saves persist locally in the browser.

## Option 2: Publish with GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy-pages.yml` workflow will build and publish your live site automatically.
