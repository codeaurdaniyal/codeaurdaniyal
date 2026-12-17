# Portfolio website

This folder contains a static HTML/CSS portfolio for Daniyal Saleem.

## Local preview
From repository root:
```sh
python -m http.server 8000 --directory docs
```
Open http://localhost:8000/.

## Publish with GitHub Pages
In the repository, open Settings > Pages > Build and deployment. Choose Deploy from a branch, main, /docs, then Save. The expected project site is https://codeaurdaniyal.github.io/codeaurdaniyal/ after a successful deployment.

## Structure
- index.html: all sections and content
- assets/site.css: responsive layout, colors and typography
- assets/favicon.svg: local favicon
- assets/mi-water-preview.png: existing portfolio illustration
- .nojekyll: publish static files without Jekyll

External project websites are displayed as non-clickable domains. GitHub source links are provided for engineering projects. The Content Hub project is labeled planning; illustrations are labeled, not live screenshots. Uses Remix Icon 4.3.0 from jsDelivr for decorative interface icons. No analytics, contact form, external scripts or backend required.
