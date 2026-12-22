const host = 'data-api' + '.binance.vision';
const symbols = encodeURIComponent('["BTCUSDT","ETHUSDT","SOLUSDT","BNBUSDT","XRPUSDT","TRXUSDT","DOGEUSDT","LINKUSDT"]');
const fullUrl = 'https://' + host + '/api/v3/ticker/price?symbols=' + symbols;

const elementMap = {
    'BTCUSDT': 'btc-price',
    'ETHUSDT': 'eth-price',
    'SOLUSDT': 'sol-price',
    'BNBUSDT': 'bnb-price',
    'XRPUSDT': 'xrp-price',
    'TRXUSDT': 'trx-price',
    'DOGEUSDT': 'doge-price',
    'LINKUSDT': 'link-price'
};

async function fetchCryptoPrices() {
    try {
        const response = await fetch(fullUrl);
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        
        data.forEach(coin => {
            const elementId = elementMap[coin.symbol];
            const priceElement = document.getElementById(elementId);
            
            if (priceElement) {
                const formattedPrice = parseFloat(coin.price).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 4
                });
                priceElement.innerText = '$' + formattedPrice;
            }
        });
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

fetchCryptoPrices();
setInterval(fetchCryptoPrices, 3000);
