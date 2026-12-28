# Portfolio

Use Node 22.12+ or Node 24. Run `npm ci` and `npm run dev` to develop locally.
Run `npm run build` to type-check and build, then `npm run preview` to review the result.

## Deployment

Build the redesign branch with `npm run build`. Serve only `dist/` at the site root.
For the preview Worker, the equivalent explicit deploy command after building is
`npx wrangler deploy --name daniel-website-preview --assets ./dist`.
If Cloudflare currently serves the repository root, update that setting before deploying.

## Editing

- Edit projects, work history, toolkit and introduction in `src/content.ts`.
- Match each project ID to its illustration in `src/art/Scenes.tsx`.
- Edit hobby labels and their animated SVGs together in `src/art/Hobbies.tsx`.
- Replace the PDF or portrait in `public/`, keeping filename capitalization.
- The animated logo is `public/DK-small.webp`. The favicon and reduced-motion logo use `public/dk.png`.

## Smoke test

Check the menu below and above 701px. Scroll through Projects and confirm the final panel aligns with the right edge. Check landscape and reduced motion for vertically stacked projects. Open the résumé, confirm the preview renders and click the logo to return to the top.

## Static preview fallback

The Vite input is src/index.html. The root index.html, assets/ and copies of public files are generated for the root-based preview. Refresh them with npm run build followed by node stage-preview.mjs --refresh when committing changes. Once the preview uses dist exclusively, these generated copies and the staging step can be removed.
