# Portfolio

Use Node 22.12+ or Node 24. Run `npm ci` and `npm run dev` to develop locally.
Run `npm run build` to type-check and build, then `npm run preview` to review the result.

## Deployment

This branch supports the original static preview deployment. Edit src/index.html and the React files in src. Run `npm run build` before pushing. The build also refreshes the root index.html, root-level JS and CSS bundles, and public file copies. Commit those generated files with source changes until the host is configured to deploy dist directly. For a new deployment, use dist as the static directory.

## Editing

- Edit projects, work history, toolkit and introduction in `src/content.ts`.
- Match each project ID to its illustration in `src/art/Scenes.tsx`.
- Edit hobby labels and their animated SVGs together in `src/art/Hobbies.tsx`.
- Replace the PDF or portrait in `public/`, keeping filename capitalization.
- The animated logo is `src/DK-frames.webp (10 × 12 sprite sheet)`. The favicon and reduced-motion logo use `public/dk.png`.

## Smoke test

Check the menu below and above 701px. Scroll through Projects and confirm the final panel aligns with the right edge. Check landscape and reduced motion for vertically stacked projects. Open the résumé, confirm the preview renders and click the logo to return to the top.

## Employer artwork

Small raster marks identify past employers. The image sources are [Amazon](https://logowik.com/content/uploads/images/amazon6707.jpg), [Behaviour Interactive](https://cdn.mobygames.com/logos/17354191-behaviour-interactive-inc.png), [Co-operators](https://cdn.brandfetch.io/id4egM2Uwy/w/400/h/400/theme/dark/icon.jpeg) and [Waterloo](https://alis.alberta.ca/media/2s4ijvxj/uwaterloo-optometry-logo2.jpg).
