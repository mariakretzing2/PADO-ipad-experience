# PADO iPad Experience

Interactive kiosk web experience for iPad conference display.

## Structure

```
index.html              # Entry point
src/
  css/
    reset.css           # Kiosk-safe CSS reset (no scroll bounce, no tap highlight)
    main.css            # Design system + all screen styles
  js/
    router.js           # Screen navigation + 3-minute idle reset
    main.js             # Init, zoom prevention, orientation lock
assets/
  images/               # Logos, photos, illustrations
  fonts/                # Self-hosted fonts (optional)
  video/                # Background or demo video clips
components/             # Reusable HTML snippets (copy-paste or web components)
```

## Running Locally

Open `index.html` directly in Safari — no build step needed.

For local server (avoids some iOS restrictions):
```bash
npx serve .
```
Then open the URL in Safari on iPad.

## iPad Kiosk Setup

1. Open in Safari
2. Add to Home Screen → opens fullscreen with no browser chrome
3. Enable Guided Access (Settings → Accessibility → Guided Access) to lock the iPad to the app

## Adding Screens

1. Add a `<section id="screen-<name>" class="screen" data-screen="<name>">` block in `index.html`
2. Add a tile or button with `data-target="<name>"` to navigate to it
3. Style the screen in `main.css`
