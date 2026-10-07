# Gacias Painting and Janitorial

A one-page site for a painting and janitorial crew, built with Vite, React, and TypeScript.

The page introduces both services, explains how a visit works, and includes a request form. The form checks the fields and shows a confirmation on the page. It does not send email or text yet.

The phone number and email in the footer are starter details. Change them, along with the sentences on the page, in `src/content.ts`.

## Run it locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:47321.

## What the three tools do

- **React** draws the page from the components in `src/components`.
- **TypeScript** checks that the data you pass around has the shape the page expects.
- **Vite** serves the site while you edit, and builds the files you would publish.

## Scripts

- `npm run dev` starts the local site.
- `npm run build` typechecks and creates a production build in `dist`.
- `npm run lint` runs the linter.
- `npm run preview` serves the production build locally.
