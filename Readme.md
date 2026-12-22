# Cryptocurrency Live Price List

Check the live verison here: https://erayatak.github.io/crypto-currency-live-price-list/

A lightweight, single-page app that tracks **eight cryptocurrency prices** on Binance. It fetches prices when you open the page and refreshes them **every three seconds** without reloading the page.

## Supported cryptocurrencies

All prices are quoted in **USDT (Tether)** and displayed with two to four decimal places.

| Cryptocurrency | Trading pair |
| --- | --- |
| Bitcoin | BTC/USDT |
| Ethereum | ETH/USDT |
| Solana | SOL/USDT |
| BNB | BNB/USDT |
| XRP | XRP/USDT |
| TRON | TRX/USDT |
| Dogecoin | DOGE/USDT |
| Chainlink | LINK/USDT |

## How it works

The app uses HTML, CSS, and vanilla JavaScript. Each refresh sends a single request for all eight trading pairs to the Binance public market data API using the browser's built-in `fetch()` function.

JavaScript matches each symbol in the response to its row in the list. For example, the price for `BTCUSDT` goes into the element with the ID `btc-price`. Only the price text changes, so the rest of the page stays in place.

## Run locally

1. Clone the repository or download and extract the ZIP file.
2. Open [index.html](index.html) in a browser with an internet connection.

No dependencies, build step, or API key are required. To deploy the app on a static host such as GitHub Pages, keep [index.html](index.html), [style.css](style.css), and [app.js](app.js) in the same directory.

