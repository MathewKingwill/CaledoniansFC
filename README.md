# Caledonians FC Website

The complete Caledonians FC website, configured for GitHub and Netlify.

## Run locally

Install Node.js 22 or newer, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

The static production website is generated in `out`.

## Deploy through GitHub and Netlify

1. Copy the contents of this project into the root of your GitHub repository.
2. Commit and push the changes.
3. Netlify reads `netlify.toml`, runs `npm run build`, and publishes `out`.
4. If `@netlify/plugin-nextjs` was manually added in Netlify, remove it under
   **Project configuration → Build plugins**.

The repository root must directly contain `app`, `public`, `package.json`, and
`netlify.toml`. Do not place the project inside another folder.
