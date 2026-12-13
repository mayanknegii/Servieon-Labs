# Servieon Labs

A 47-page static website exploring ServiceNow workflows and AI. Includes a draggable 3D Stellar logo, looping workflow simulations, searchable directories, and a persistent light/dark theme.

## Run locally

From the repository root with Python 3 installed:

```sh
python -m http.server 8000 --directory dist
```

Open http://localhost:8000/ in a browser. Serve the site at the domain root because it uses absolute paths.

## Edit and deploy

- Edit `template.html`, `generate.py`, `design.py` and `theme.py` for page content and structure.
- Run `python generate.py` from the repository root to regenerate the HTML. The generator uses the Python standard library.
- Styles, browser scripts, fonts and artwork live directly in `dist/`. Keep these assets when rebuilding.
- Publish `dist/` as the static output directory. No server-side application or credentials are required.

The scenarios are illustrative. The contact form saves a project brief locally. Email delivery and scheduling are not connected.

The site includes Three.js (MIT) and Space Grotesk and Playfair Display fonts (OFL). See the bundled license notices in `dist/`.
