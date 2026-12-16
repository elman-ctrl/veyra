# VEYRA · Meridian Atelier

A fictional luxury watch storefront in jade and gold. Change a case, dial or strap and see the watch and USD price update together. The original SVG artwork uses metallic gradients, individual indices and a radial dial texture.

![Meridian Atelier with a rose gold case, Bordeaux dial and leather strap](template/previews/atelier.png)

[Full desktop view](template/previews/store-1440.png) · [Mobile view](template/previews/store-390.png)

## Try a design

From the repository root with Node 24 and pnpm 10.28.2, run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the storefront](http://127.0.0.1:8191). The client has no third-party runtime dependencies. Run `pnpm build` to assemble the static site in `frontend/dist` after source edits.

Alternatively, run `docker compose up -d` to serve the template and frontend assets directly through Nginx. Use `docker compose down` to stop it. Run one server at a time. Both use port 8191 by default. Copy `.env.example` to `.env` to change PORT. Export the same PORT in the test terminal when using a custom port.

## Explore the collection

1. Choose Midnight from the collection. Steel and black leather start at $2,800.
2. Select rose gold, Bordeaux and espresso leather. The total becomes $3,570.
3. Copy the design link and open it in a new tab. Only the three finish indices travel in the URL.
4. Add two identical designs to the bag and refresh. The same configuration shares one line, up to 20 units. Different designs stay separate.

## Project structure

- [frontend](frontend) contains browser code, build and server scripts, and Playwright checks.
- [template](template) contains the HTML entry point and screenshots.
- [Browser workflow](.github/workflows/browser.yml) verifies the workspace build and the containerized storefront.

## Implementation

- [watch.js](frontend/src/watch.js) generates the vector components with unique gradient IDs for each instance. Case and strap premiums determine price. Dial colors are included.
- [store.js](frontend/src/store.js) validates design keys and persisted quantities, updates the configurator and manages the native bag dialog.
- [check.py](frontend/tests/check.py) runs Chromium checks at 320, 390 and 1440 pixels. It verifies all 36 price combinations, preset selection, design links, quantity updates, persistence and simulated checkout.

With the server running, use a second terminal to run `python -m pip install playwright`, `python -m playwright install chromium` and `pnpm test`. Set CAPTURE=1 to regenerate the screenshots.

This is a frontend demonstration. The bag uses browser storage when available. Checkout clears the bag locally and sends no order or payment details.
