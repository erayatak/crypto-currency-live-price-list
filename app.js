const priceElement = document.getElementById('btc-price');
const host = 'data-api' + '.binance.vision';
const path = '/api/v3/ticker/price?symbol=BTCUSDT';
const fullUrl = 'https://' + host + path;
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
fetchBitcoinPrice();
setInterval(fetchBitcoinPrice, 3000);
