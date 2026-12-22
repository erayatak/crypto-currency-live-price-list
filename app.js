const host = 'data-api' + '.binance.vision';
const symbols = encodeURIComponent('["BTCUSDT","ETHUSDT","SOLUSDT"]');
const fullUrl = 'https://' + host + '/api/v3/ticker/price?symbols=' + symbols;
const elementMap = {
    'BTCUSDT': 'btc-price',
    'ETHUSDT': 'eth-price',
    'SOLUSDT': 'sol-price'
};
async function fetchCryptoPrices() {
    try {
        const response = await fetch(fullUrl);
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        
        // Loop through each coin in the returned array
        data.forEach(coin => {
            const elementId = elementMap[coin.symbol];
            const priceElement = document.getElementById(elementId);
            
            if (priceElement) {
                const formattedPrice = parseFloat(coin.price).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });
                priceElement.innerText = '$' + formattedPrice;
            }
        });
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

// 4. Run immediately and repeat every 3 seconds
fetchCryptoPrices();
setInterval(fetchCryptoPrices, 3000);
