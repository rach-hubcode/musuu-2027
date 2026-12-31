# For Musuu — New Year 2027

A polished, responsive, single-page digital gift for Jasmin (“Musuu”), built with plain HTML, CSS, and JavaScript. No build step, package manager, Firebase, or backend is required.

## Run locally

1. Unzip the project.
2. Open `index.html` in a modern browser.
3. For microphone candle-blowing, use a local server (microphone permissions generally require HTTPS or localhost):
   - Python: `python -m http.server 8000`
   - Visit `http://localhost:8000`

## Publish with GitHub Pages

1. Create a GitHub repository and upload **all** files and folders from this project.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Personalize it

### Text
Open `script.js`. At the top, edit the `PERSONAL` object:
- `notes`: the three clickable envelope messages.
- `traits`: the seven “about you” card messages.

The final letter is in `index.html` inside `<article class="letter-paper">`. Edit it directly so it sounds exactly like you.

### Photos
- Put your images in `assets/photos/` (create the folder if needed).
- In `index.html`, find the `.photo-placeholder` blocks in the scrapbook and replace each placeholder `<div>` with an image, for example:

```html
<img class="your-photo-class" src="assets/photos/musuu-01.jpg" alt="A favourite photo of Musuu">
```

You can also add image slots or memory cards in the `memory-grid` section. Add your own chat screenshots and dates there; this project intentionally does not invent real memories or conversations.

### Bouquet
The sunflower bouquet is drawn directly in `index.html` as editable SVG, with its sway and leaf/ribbon motion in `style.css`. You can change petal colours, flower positions, leaf shapes, wrapping and ribbon directly in the SVG; no external bouquet image is needed.

## Features

- Cinematic intro with glowing “Musuu” lettering and animated star field.
- Midnight-blue / navy palette, teal and gold accents, responsive scrapbook layout.
- Original sunflower bouquet image with gentle sway and floating petals.
- Interactive “about you” cards and clickable envelopes.
- New Year countdown targeting **2027-01-01 00:00 Nepal time (UTC+05:45)**.
- Virtual cake with click-to-blow and optional microphone detection.
- Revealable New Year wish, hidden surprise modal, and animated opening letter.
- Reduced-motion preference support and mobile navigation.

## Notes / limitations

- Google Fonts are loaded from Google Fonts when online; fallback fonts are included.
- The microphone interaction requires browser permission and a secure context (`https://` or `localhost`). The click interaction always works.
- The countdown is fixed to the 2027 New Year moment in Nepal time. After that moment, it displays that 2027 has arrived.
- No Firebase is configured or claimed to be connected.
