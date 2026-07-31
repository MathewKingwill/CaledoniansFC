# Caledonians FC Website

The complete Caledonians FC club website, configured for deployment through
GitHub and Netlify.

## Run locally

Install Node.js 22 or newer, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build

```bash
npm run build
```

The static production website is generated in the `out` folder.

## Deploy with Netlify

1. Upload the contents of this project to the root of your GitHub repository.
2. Connect the repository to Netlify.
3. Netlify will read `netlify.toml`, run `npm run build`, and publish `out`.
4. If an old `@netlify/plugin-nextjs` plugin was manually added to the Netlify
   project, remove it under **Project configuration → Build plugins**.

The repository root must contain `app`, `public`, `package.json`, and
`netlify.toml`. Do not place the whole project inside another folder in the
repository.
