# Caledonians FC website

This is the complete source code for the Caledonians FC website, prepared as a
static Next.js export for Netlify.

## Requirements

- Node.js 22 or later
- npm

## Run locally

Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Build for Netlify

```bash
npm run build
```

The finished static website is created in the `out` folder.

### Netlify drag and drop

Upload the generated `out` folder at:

https://app.netlify.com/drop

### Netlify Git deployment

Push this project to GitHub, import it in Netlify, and use:

- Build command: `npm run build`
- Publish directory: `out`

## Editing the website

- Pages and components: `app/`
- Global styling: `app/globals.css`
- Images and badge files: `public/`

After editing, run `npm run build` again and redeploy the new `out` folder.
