# James Gocke portfolio

A plain HTML, CSS and JavaScript site. No build step: open `index.html` in a browser to see it.

## Files
- `index.html` – the page layout.
- `styles.css` – the Swiss look: Inter Tight, black on white, one red accent.
- `app.js` – filters, the 9:16 grid / Titles switch, the project view, share links.
- `projects.js` – **your content**. Edit this to add or change projects, your About text and contact details.
- `media/` – optional spot for poster stills (jpg or webp, 9:16). Keep videos on a video host, not here.

## Adding a project's video (Bunny Stream)
1. In `projects.js`, set `SITE.bunnyHost` to your library's CDN hostname, like `vz-1a2b3c4d-5e6.b-cdn.net` (Bunny: Stream > your library > API).
2. Give each project its Bunny video ID: `bunny: "VIDEO-ID"`. The site then uses Bunny's thumbnail as the still, Bunny's short preview clip as the muted grid loop, and the full stream in the project view.
3. Extra cuts: `cuts: [{ bunny: "VIDEO-ID" }]`.

If a preview clip is missing, the grid shows the still instead. You can also set `poster`, `preview` or `video` by hand to any image, `.mp4` or `.m3u8` link, and those win over Bunny's.

Each project gets its own link, like `jgocke.com/#live-from-sephora`, and the Copy link button in the project view copies it.

## Hosting setup
1. **GitHub:** keep this folder in a private repository.
2. **Bunny Stream:** create a video library, upload your 9:16 cuts, and under the library's Security settings add `jgocke.com` and your `pages.dev` address as allowed domains. Bunny's docs warn that "Block direct URL file access" breaks playback on many Apple devices, so leave it off.
3. **Cloudflare Pages:** Workers & Pages > Create > Pages > Connect to Git, pick the repository, leave the build command empty and set the output folder to `/`. Every push to GitHub updates the site.
4. **Domain:** in the Pages project, Custom domains > add `jgocke.com` and `www.jgocke.com`. Using `jgocke.com` itself needs the domain added to Cloudflare and its nameservers switched to Cloudflare's. Check that Cloudflare copied every existing DNS record before you switch, and keep the Squarespace site until the new one loads on jgocke.com.
