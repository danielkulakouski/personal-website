# Daniel Kulakouski

[danielkulakouski.com](https://danielkulakouski.com) · My software engineering portfolio, work history, and résumé.

Built with React, TypeScript, Vite, Tailwind CSS, and Motion. Scrolling turns the chrome DK logo, advances the career timeline, and moves through illustrated project cards. With reduced motion enabled, the projects stack vertically and the technology list stays still. The build generates a [first-page preview](scripts/render-resume.mjs) from the résumé PDF. The browser loads it as an image and links to the original document.

## Run locally

Use Node.js 22.12+ or 24 and npm.

```sh
npm ci
npm run dev
```

## Make changes

| To change                             | Start here                                                                                         |
| ------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Bio, contact details, or technologies | [Profile](src/data/profile.ts)                                                                     |
| Work history                          | [Experience data](src/data/experience.ts) and [employer logos](src/art/employers/)                 |
| Project cards                         | Add a [project](src/data/projects.ts) and match its ID to an [illustration](src/art/Scenes.tsx).   |
| Page structure                        | Create a [section](src/sections/) and place it in [main.tsx](src/main.tsx).                        |
| Shared UI and styling                 | [Components](src/components/), [artwork](src/art/), and [styles](src/styles/)                      |
| Page metadata                         | [Source HTML](src/index.html)                                                                      |
| Portrait, icon, or résumé             | Replace the corresponding file in [public](public/). Keep the filename to preserve existing links. |

## Verify changes

```sh
npm run check
npm run build
npx playwright install chromium
npm test
```

The checks cover TypeScript and formatting. The [browser tests](tests/portfolio.spec.ts) start a preview of the latest build and exercise desktop, tablet, and mobile layouts. Install Chromium once per Playwright version. For manual review, run `npm run preview`.

## Publish

Every push to `redesign` runs the [deployment workflow](.github/workflows/deploy.yml). GitHub Actions installs dependencies, checks the source, builds the site and publishes only `dist/` to [danielkulakouski.com](https://danielkulakouski.com).

Commit changes to the source and assets in `src/` and `public/`. The build generates the résumé preview and production bundles automatically. The custom domain is managed in the repository’s Pages settings.

## Credits

Typography by [Inter Tight](https://fonts.google.com/specimen/Inter+Tight). Icons from [Lucide](https://lucide.dev/).

Employer logo sources include [Amazon](https://logowik.com/content/uploads/images/amazon6707.jpg), [Behaviour Interactive](https://cdn.mobygames.com/logos/17354191-behaviour-interactive-inc.png), [Co-operators](https://cdn.brandfetch.io/id4egM2Uwy/w/400/h/400/theme/dark/icon.jpeg) and [Waterloo](https://alis.alberta.ca/media/2s4ijvxj/uwaterloo-optometry-logo2.jpg).
