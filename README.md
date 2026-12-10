# Evergreen Wishes

A lightweight, personalized Christmas greeting card built with HTML, CSS, and vanilla JavaScript. No build step, backend, account, external assets, or paid services are required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. For example, with Python installed:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Personalize and share

1. Enter a recipient name and, optionally, a personal dedication.
2. The card preview updates as you type.
3. Select **Create their card** to make a link containing the card details.
4. Copy the link or open the WhatsApp share link.

The recipient and optional dedication are stored in the URL as `to` and `message` query parameters. Opening the link restores the card automatically. The greeting itself always reads **Merry Christmas**. Names are limited to 40 Unicode code points and dedications to 180 Unicode code points; counters use the same limits.

## Privacy

The recipient name and dedication are part of the shareable URL. Anyone with that link can read them, and URLs may remain in browser history or hosting request logs. The app does not use accounts, cookies, analytics, a database, or other persistent storage. Avoid putting sensitive information in a card. Choosing WhatsApp opens a message containing the complete share link.

## Deploy

### GitHub Pages

1. Push these files to the root of a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose the branch and `/ (root)` folder, then save.
4. After GitHub Pages publishes the site, open its published URL and test a generated share link on that URL.

### Netlify

1. Create a new site from the GitHub repository, or drag this folder into Netlify’s manual deploy area.
2. Leave the build command empty and set the publish directory to the project root.
3. After publishing, open the site URL and test a generated share link on that URL.

Netlify reads the root `_headers` file and applies its security headers. GitHub Pages does not apply this file; configure equivalent headers with a host that supports them if deploying there.

The app constructs share links from the URL where it is currently running. Generate final links from the published site—not from a local `file:` URL or development server—so recipients can open them online.

## Accessibility and motion

The form has labels, the preview announces live changes, and controls have visible keyboard focus. Snowfall and other animations are disabled when the visitor prefers reduced motion.
