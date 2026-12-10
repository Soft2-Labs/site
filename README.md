# site

The Soft2Labs web site, served at https://soft2.ai by GitHub Pages.

An Angular app prerendered to static HTML at build time: one file per page, no server.

| Path | Page |
|---|---|
| `/` | The organisation, the animated mark, beliefs and products |
| `/soft2agent` | Soft2Agent (coming soon) |
| `/k2ools` | k2ools, the open-source Kubernetes tools; unklog has its own site at https://unklog.soft2.ai |

```sh
npm install
npm start        # http://localhost:4200
npm run build    # static files in dist/
```

Every push to `main` builds the site and deploys it to GitHub Pages (`.github/workflows/pages.yml`).

Colours and type come from the Soft2Agent brand kit: tokens in `src/styles.css`, fonts in `src/fonts/`.
To add a product, add a page in `src/app/pages/`, a route with its `title` and `data.description` in
`src/app/app.routes.ts` (they become the page's search and link-preview tags, see `src/app/seo.ts`),
a menu entry in `src/app/app.html` and its URL, with a trailing slash, in `public/sitemap.xml`.

The link-preview image `public/social-preview.png` (1200×630) is rendered from
`Branding/soft2labs/social-preview.html` in the workspace with headless Chrome.
