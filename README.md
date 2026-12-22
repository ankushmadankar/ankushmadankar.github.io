# Developer portfolio

A static website: plain HTML, CSS and JavaScript. There is nothing to install or build.
The font loads from Google Fonts. Without internet, the page uses a system font.

| File | What it does |
|---|---|
| `index.html` | All text and sections |
| `desktop-mcp.html` | Case study about the Desktop MCP template |
| `addnode-plan.jpg` | Image next to the Addnode job |
| `job-*.svg` | Drawings next to the other jobs (6 files) |
| `styles.css` | Colours, layout, light and dark theme |
| `main.js` | The plan drawing and its "Fix errors" button |
| `favicon.svg` | Browser tab icon |

## See it on your PC

Double-click `index.html`.

## Change the colours

Edit the values at the top of `styles.css`.

## Put it online

All paths are relative, so the site works at the root of a domain or in a subfolder.

**GitHub Pages**

1. Create a public repository, for example `<username>.github.io`.
2. Upload the files in this folder to the root of the repository.
3. Open Settings > Pages. Choose "Deploy from a branch", then `main` and `/ (root)`.
4. The site opens at `https://<username>.github.io`.

**Netlify, Cloudflare Pages or Azure Static Web Apps**

Use this folder as the site folder and leave the build command empty.

## Add a project link

In `index.html`, find the project `<article>` and put a link in its heading:

```html
<h3><a href="https://github.com/your-name/your-repo">Project name</a></h3>
```
