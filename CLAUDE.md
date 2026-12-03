# Luke's Arcade

A static website, hosted on GitHub Pages at https://lukebrysonegan-eng.github.io/arcade/.
It holds every game and app Luke makes, so anyone can play them in a normal browser
without a Claude account. The QR code on the home page points to that address.

## Adding a new game (do this for every new game, without being asked twice)

When Luke makes a new game or app, or asks to "add it to the arcade":

1. Get the game's HTML.
   - Claude artifact: use the Artifact tool, `action: "read"`, with the artifact URL and
     `path: "index.html"`, then copy the saved file.
   - GitHub repo: clone it and copy its `index.html` (plus any css/js/images it loads).
2. Put it in `games/<short-folder-name>/index.html` (lowercase, hyphens, no spaces).
3. Make sure the page is a complete HTML document (starts with `<!doctype html>`, has a
   charset + viewport meta, and a `[hidden]{display:none!important}` rule if it uses the
   `hidden` attribute). Artifact downloads usually already are.
4. Make it run without Claude. Any use of `window.claude` must be guarded, e.g.
   `if (window.claude?.use) {...}`, so the game still works when it is missing. If the
   game cannot work at all without Claude (it calls Claude's AI, like Shortlist), link
   the claude.ai artifact instead and set `ext: true`.
5. Add one line to `games.js` (name, url `games/<folder>/`, a colour number `h`).
6. Test it: serve the repo folder (`python3 -m http.server`), open the home page and the
   game in Playwright, and check there are no page errors.
7. Commit and push to `main`. GitHub Pages republishes in about a minute.

## Rules

- Don't load anything from Claude-only services. CDNs like cdnjs or jsdelivr are fine.
- Keep the QR code as the inline SVG in `index.html`; it encodes the site address above.
  If the site address ever changes, regenerate it (Python `qrcode` package, border 2).
- Don't commit secrets.
