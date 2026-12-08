# rakaaufarluthfan.dev

Source of my portfolio: **https://rakaaufarluthfan.dev**

Hand-written HTML, CSS and vanilla JavaScript. No framework, no build step, no dependencies.

## Structure

| File | Purpose |
|---|---|
| `index.html` | All content, semantic markup, structured data |
| `styles.css` | Design tokens, light/dark themes, scroll-driven reveal, print-as-CV styles |
| `main.js` | Scroll-spy, contact links built on interaction, click-to-play YouTube facade |
| `vercel.json` | Security headers: strict Content-Security-Policy, HSTS, no framing |
| `robots.txt` | Search engines allowed, AI crawlers and bulk scrapers disallowed |
| `media/` | Project cover art and gameplay trailers |

## Notes

- Works without JavaScript; motion respects `prefers-reduced-motion`.
- No inline scripts or styles, so the CSP needs no `unsafe-inline`.
- Email and phone are not present in the markup; the links are assembled when a visitor interacts with them.
- Third-party requests happen only when the YouTube player is started.

## Run locally

```sh
python -m http.server 4174
```

Then open http://localhost:4174. Security headers are applied by Vercel in production.

## Credits

Game cover art and trailers belong to their respective studios and publishers and are shown here to illustrate projects I worked on.
