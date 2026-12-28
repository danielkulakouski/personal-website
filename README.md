# danielkulakouski.com

My personal website: a single static page built with plain HTML, CSS, and JavaScript. There are no dependencies to install and no build step. The resume preview loads [PDF.js](https://mozilla.github.io/pdf.js/) from a CDN.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and hobby illustrations |
| `style.css` | Base layout and animations |
| `projects.css` | Project slides, navigation, and responsive rules |
| `projects.js` | Project data, artwork, and section backgrounds |
| `app.js` | Scrolling, menu, and resume preview |

## Run locally

```sh
python3 -m http.server
```

Then open http://localhost:8000.
