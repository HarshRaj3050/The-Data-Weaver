// Stock API functions using Alpha Vantage (free tier)
class StockAPI {
    constructor() {
        // Using demo API key - users should get their own from https://www.alphavantage.co/support/#api-key
        this.apiKey = 'demo';
        this.baseUrl = 'https://www.alphavantage.co/query';
    }

    async getStockData(symbol, days = 30) {
        try {
            // For demo purposes, we'll use TIME_SERIES_DAILY
            const url = `${this.baseUrl}?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${this.apiKey}`;
            
            const response = await fetch(url);
            const data = await response.json();
            
            if (data['Error Message']) {
                throw new Error('Invalid stock symbol or API limit reached');
            }
            
            if (data['Note']) {
                // API limit reached, return mock data
                return this.getMockStockData(symbol, days);
            }
            
            const timeSeries = data['Time Series (Daily)'];
            if (!timeSeries) {
                return this.getMockStockData(symbol, days);
            }
            
            // Convert to our format
            const stockData = [];
            const dates = Object.keys(timeSeries).slice(0, days).reverse();
            
            dates.forEach(date => {
                const dayData = timeSeries[date];
                stockData.push({
                    date: date,
                    open: parseFloat(dayData['1. open']),
                    high: parseFloat(dayData['2. high']),
                    low: parseFloat(dayData['3. low']),
                    close: parseFloat(dayData['4. close']),
                    volume: parseInt(dayData['5. volume'])
                });
            });
            
            return stockData;
            
        } catch (error) {
            console.warn('Stock API error, using mock data:', error);
            return this.getMockStockData(symbol, days);
        }
    }

    getMockStockData(symbol, days) {
        // Generate realistic mock data for demo
        const stockData = [];
        const basePrice = this.getBasePriceForSymbol(symbol);
        let currentPrice = basePrice;
        
        const today = new Date();
        
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            
            // Add some realistic volatility
            const volatility = 0.03; // 3% daily volatility
            const change = (Math.random() - 0.5) * 2 * volatility;
            currentPrice = currentPrice * (1 + change);
            
            const open = currentPrice * (1 + (Math.random() - 0.5) * 0.01);
            const close = currentPrice * (1 + (Math.random() - 0.5) * 0.01);
            const high = Math.max(open, close) * (1 + Math.random() * 0.02);
            const low = Math.min(open, close) * (1 - Math.random() * 0.02);
            
            stockData.push({
                date: date.toISOString().split('T')[0],
                open: parseFloat(open.toFixed(2)),
                high: parseFloat(high.toFixed(2)),
                low: parseFloat(low.toFixed(2)),
                close: parseFloat(close.toFixed(2)),
                volume: Math.floor(Math.random() * 10000000) + 1000000
            });
        }
        
        return stockData;
    }

    getBasePriceForSymbol(symbol) {
        const basePrices = {
            'AAPL': 180,
            'GOOGL': 140,
            'MSFT': 380,
            'TSLA': 250,
            'NVDA': 480
        };
        return basePrices[symbol] || 100;
    }

    calculateDailyReturn(stockData) {
        return stockData.map((day, index) => {
            if (index === 0) return { ...day, return: 0 };
            
            const prevClose = stockData[index - 1].close;
            const currentClose = day.close;
            const dailyReturn = ((currentClose - prevClose) / prevClose) * 100;
            
            return { ...day, return: parseFloat(dailyReturn.toFixed(2)) };
        });
    }
}