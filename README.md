# VEYRA · Meridian Atelier

A fictional luxury watch storefront in jade and gold. Change a case, dial or strap and see the watch and USD price update together. The original SVG artwork uses metallic gradients, individual indices and a radial dial texture.

![Meridian Atelier with a rose gold case, Bordeaux dial and leather strap](atelier.png)

[Full desktop view](store-1440.png) · [Mobile view](store-390.png)

## Try a design

Run `python -m http.server 8191 --bind 127.0.0.1` from the project root and open [the storefront](http://127.0.0.1:8191). The client uses HTML, CSS and JavaScript with no build step or external assets.

1. Choose Midnight from the collection. Steel and black leather start at $2,800.
2. Select rose gold, Bordeaux and espresso leather. The total becomes $3,570.
3. Copy the design link and open it in a new tab. Only the three finish indices travel in the URL.
4. Add two identical designs to the bag and refresh. The same configuration shares one line, up to 20 units. Different designs stay separate.

## Implementation

- [watch.js](watch.js) generates the vector components with unique gradient IDs for each instance. Case and strap premiums determine price. Dial colors are included.
- [store.js](store.js) validates design keys and persisted quantities, updates the configurator and manages the native bag dialog.
- [check.py](check.py) runs Chromium checks at 320, 390 and 1440 pixels. It verifies all 36 price combinations, preset selection, design links, quantity updates, persistence and simulated checkout.

With the server running, use a second terminal to run `python -m pip install playwright`, `python -m playwright install chromium` and `python check.py`. Set CAPTURE=1 to regenerate the screenshots.

This is a frontend demonstration. The bag uses browser storage when available. Checkout clears the bag locally and sends no order or payment details.
