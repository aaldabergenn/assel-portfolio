# Assel Aldabergen - Portfolio

[View live portfolio](https://assel-portfolio.vercel.app/)

An English-language portfolio built with Next.js App Router. The home page is statically rendered and follows the browser's light or dark color preference.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To verify a production build, run `npm run build` followed by `npm start`.

## Project structure

- `app/page.jsx` assembles the portfolio.
- `components/` contains Hero, Projects, Skills, Contacts and the shared scatter plot.
- `app/globals.css` contains the responsive layout, colors and theme styles.
- `public/images/` contains the original project images and animated Pong recording.

## Deploy to Vercel

Push the `main` branch to GitHub and import the repository in Vercel. Use the Next.js framework preset and the repository root as the root directory. The site requires no application environment variables.

