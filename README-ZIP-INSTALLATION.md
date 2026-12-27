# ZIP Installation & GitHub Pages Deployment Guide

## 1. Local Preview
Extract `Intech-Technology-VM-Pass-Premium-Documentation.zip` and open `site/index.html` in any modern browser (Chrome, Edge, Firefox, Safari). No build step, Node.js server, or database is required.

Optional local server (recommended for clean testing):
```bash
cd VM-Pass-Intech-Technology-Documentation
python3 -m http.server 8000
# Open http://localhost:8000/site/index.html
```

## 2. Publishing to GitHub & GitHub Pages
1. Copy the extracted folders (`README.md`, `assets/`, `docs/`, `site/`, `css/`, `js/`, `github/`, etc.) into your repository while preserving your existing VM Pass application source code.
2. Push to GitHub.
3. In **Repository Settings → Pages**, deploy from your main branch root (then your site will be accessible at `https://intechgruop.github.io/vmpassword/site/index.html`).

## 3. Recommended Pre-Publish Updates
- Replace `assets/dashboard.png`, `assets/accounts.png`, `assets/import.png`, and `assets/settings.png` with genuine VM Pass v1.1 screenshots (redacting sensitive accounts).
- Update `docs/import-guide.md` and `site/import.html` with the exact supported file extensions from your application source.
- Add exact release dates, SHA-256 checksums, and itemized release notes in `CHANGELOG.md` and `site/changelog.html`.
- Update `SECURITY.md` and `site/security.html` only with verified encryption/storage details from the source code.
