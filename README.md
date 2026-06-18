# Mini Mart System

Mini Mart System is a single-file retail dashboard UI with an accompanying Express server stub. The tracked HTML contains a real dashboard interface with inventory, POS, sales, reports, and settings sections rendered in the browser.

## Current status

- Repository state: lightweight runnable HTML app
- Product focus: mini-mart dashboard and point-of-sale interface
- Build status from this audit: Static HTML verified visually; Express server health endpoint returned HTTP 200 after dependency install and route cleanup
- Screenshot status: Real screenshot added from the tracked interface

## Verified files

- `mini-mart-system.html`
- `server.js`
- `package.json`
- `config.json`

## Interface preview

![Mini Mart dashboard](./docs/images/app-home.png)

## Tech stack

- HTML
- CSS
- Vanilla JavaScript
- Chart.js via CDN
- Bootstrap via CDN
- Express

## Setup

```bash
npm install
npm start
```

If you prefer, you can also open `mini-mart-system.html` directly in a browser for a static preview.

## Testing

See [TESTING_GUIDE.md](./TESTING_GUIDE.md).

## Known limitations

- This is a single-file implementation rather than a modular application structure
- Data persistence and API depth were not deeply verified in this audit pass
- No automated tests are tracked

## Roadmap

- Split the HTML, CSS, and JavaScript into maintainable source files
- Add persistence and transaction verification tests
- Expand server routing if backend features are intended

## Repo docs

- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
- [REAL_STATS.md](./REAL_STATS.md)
- [TESTING_GUIDE.md](./TESTING_GUIDE.md)
