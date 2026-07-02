# TrinityOps Canon — aitrinityops.com

The practical, community-driven body of knowledge for **AI-native engineering**, built with [Docusaurus](https://docusaurus.io) in docs-only mode. The docs *are* the site.

Live: **https://aitrinityops.com**

## Structure

```
docs/
├── what-is-trinityops.md      # home (slug: /)
├── three-pillars.md
├── use-case-library.md
└── patterns/
    └── kubernetes-pod-rca.md  # pattern page + template
docusaurus.config.js
sidebars.js
src/css/custom.css
static/
├── CNAME                      # aitrinityops.com custom domain
└── img/logo.svg
.github/workflows/deploy.yml   # build + deploy to GitHub Pages
files/                         # source/working material — gitignored, not published
```

## Local development

```bash
npm install
npm run start      # http://localhost:3000
npm run build      # static build into build/
```

## Publishing

Push to `main`. GitHub Actions builds the site and deploys it to GitHub Pages
(`.github/workflows/deploy.yml`). The `static/CNAME` file keeps the
`aitrinityops.com` custom domain bound on every deploy.

### Growing the canon

A new use case is just a markdown file:

```
Draft agent → docs/patterns/<agent-name>.md → git commit + push → auto-deploy → live
```

Add the new page to `sidebars.js` under **Patterns** and flip its status in
`docs/use-case-library.md`.

---

Built in public by [Gourav Shah](https://www.linkedin.com/in/gouravshah).
