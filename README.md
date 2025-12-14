# 🌙 Lunar Stocks Dashboard 📈

A fun dashboard that explores the mystical connection between moon phases and tech stock performance. This project mashes up two completely unrelated data sources to create an entertaining visualization.

## Features

- **Real-time moon phase tracking** with current lunar information
- **Stock price data** for major tech companies (AAPL, GOOGL, MSFT, TSLA, NVDA)
- **Interactive charts** showing stock performance by moon phase
- **Timeline visualization** combining stock prices with lunar cycles
- **Lunar trading insights** with best/worst performing moon phases

## Data Sources

1. **Stock Data**: Alpha Vantage API (with fallback to realistic mock data)
2. **Moon Phases**: FarmSense Lunar API (with mathematical fallback calculation)

## Setup

1. **Clone or download** this project
2. **Open `index.html`** in a modern web browser
3. **Optional**: Get a free API key from [Alpha Vantage](https://www.alphavantage.co/support/#api-key) and replace the demo key in `api/stocks.js`

## How It Works

The dashboard:
- Fetches the last 30 days of stock data for the selected company
- Calculates moon phases for the same period
- Combines the data to show correlations between lunar cycles and stock performance
- Displays insights like which moon phase historically performed best

## Charts & Visualizations

- **Moon Phase Performance**: Bar chart showing average daily returns by moon phase
- **Stock Timeline**: Line chart with stock prices over time, with moon phase tooltips
- **Current Moon**: Live display of today's moon phase and illumination
- **Trading Insights**: Summary statistics of lunar trading patterns

## Technical Stack

- **Frontend**: Vanilla HTML, CSS, JavaScript
- **Charts**: Chart.js for interactive visualizations
- **APIs**: Alpha Vantage (stocks), FarmSense (moon phases)
- **Fallbacks**: Mock data generation and mathematical moon phase calculation

## Disclaimer

⚠️ **This is for entertainment purposes only!** 

Please don't make actual investment decisions based on moon phases. While the correlations shown might be interesting, they're likely coincidental and not predictive of future performance.

## Browser Compatibility

Works in all modern browsers that support:
- ES6+ JavaScript features
- Fetch API
- CSS Grid and Flexbox

## License

MIT License - Feel free to use and modify for your own lunar trading adventures! 🚀🌙