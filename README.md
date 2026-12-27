# Meety Labs website

The official landing page for the Meety ecosystem. The static site is designed
for GitHub Pages at https://meety-labs.github.io/.

## Develop locally

No package installation or build is required:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. All images, styles, fonts and scripts are local.
The theme follows the device by default and the optional switch remembers the
visitor's choice in local storage. No analytics, cookies or external resources
are loaded by the homepage itself.

## Publish

1. Open this repository's **Settings → Pages**.
2. Select **Deploy from a branch** as the source, then **main** and **/ (root)**.
3. Save, wait for the Pages deployment, then check https://meety-labs.github.io/.
4. Add the website URL to the Meety Labs organization profile and the Meety,
   Nexus, Desktop and UI repository About sections and README files.

After publishing, register the URL-prefix property in Google Search Console
and Bing Webmaster Tools, verify ownership, and submit `sitemap.xml`.
Do not change the canonical URL until a custom domain is configured.

## Maintain

- `index.html`: content, product links, metadata and structured data.
- `styles.css`: responsive layout and Meety color tokens.
- `theme.js`: optional light/dark theme switch.
- `assets/`: official product branding, screenshots, local fonts and share image.
- `robots.txt`, `sitemap.xml`: crawler discovery.

Product details are based on the projects' README files. Release and installation
links point to the publishing repositories identified in those READMEs; source
links point to the Meety Labs organization. Screenshots are from the upstream
project documentation (illustrated test users), not live user data. Refresh them
when releases change materially.

Manrope is distributed under the SIL Open Font License 1.1; see
[assets/manrope-OFL.txt](assets/manrope-OFL.txt).
