// 1. Select the HTML element where the price will be displayed
const priceElement = document.getElementById('btc-price');

// 2. Construct Binance's official public market data URL safely
const host = 'data-api' + '.binance.vision';
const path = '/api/v3/ticker/price?symbol=BTCUSDT';
const fullUrl = 'https://' + host + path;

// 3. Function to fetch and update the Bitcoin price
async function fetchBitcoinPrice() {
    try {
        const response = await fetch(fullUrl);
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        
        const currentPrice = parseFloat(data.price).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
        
        priceElement.innerText = '$' + currentPrice;
    } catch (error) {
        console.error('Fetch error:', error);
        priceElement.innerText = 'Error';
    }
}

// 4. Run immediately on page load and repeat every 3 seconds
fetchBitcoinPrice();
setInterval(fetchBitcoinPrice, 3000);
