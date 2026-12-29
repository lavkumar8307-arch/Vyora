# Vyora

Vyora is a responsive clothing storefront for relaxed shirts and graphic tees. It includes a product catalog, a shopping bag, and a demo checkout.

## Run locally

From this directory, start a local web server:

```powershell
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Project files

- `index.html` — storefront, product catalog, brand story, and shopping bag
- `checkout.html` — demo checkout page
- `styles.css` — shared responsive styles and cart animation
- `app.js` — product catalog and shopping bag behavior
- `checkout.js` — checkout summary and demo order flow
- `assets/` — product photography

Cart contents are stored in the browser's local storage. Checkout is for demonstration only; it does not process payments.
