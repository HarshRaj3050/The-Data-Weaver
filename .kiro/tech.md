# Technical Documentation: Lunar Stocks Dashboard

## Technology Stack

### Frontend Technologies
- **HTML5**: Semantic markup with modern web standards
- **CSS3**: Grid layout, Flexbox, custom properties, animations
- **JavaScript ES6+**: Classes, async/await, modules, destructuring
- **Chart.js**: Interactive data visualizations
- **Date-fns**: Date manipulation and formatting

### APIs & Data Sources
- **Alpha Vantage API**: Stock market data (free tier)
- **FarmSense Lunar API**: Moon phase information
- **Mathematical Fallbacks**: Astronomical calculations for offline mode

## Architecture Patterns

### Class-Based Architecture
```javascript
// Main orchestrator
class LunarStocksDashboard {
    constructor() {
        this.stockAPI = new StockAPI();
        this.moonAPI = new MoonAPI();
    }
}

// Specialized API handlers
class StockAPI { /* stock data logic */ }
class MoonAPI { /* lunar calculations */ }
```

### Async Data Pipeline
```javascript
// Parallel data fetching
const [stockData, moonPhases] = await Promise.all([
    this.stockAPI.getStockData(symbol, 30),
    this.moonAPI.getMoonPhases(startDate, endDate)
]);
```

### Graceful Degradation
- Primary API → Fallback API → Mock Data
- Network errors handled with user-friendly messages
- Offline functionality through mathematical calculations

## Data Models

### Stock Data Structure
```javascript
{
    date: "2024-12-14",
    open: 180.25,
    high: 182.50,
    low: 179.80,
    close: 181.75,
    volume: 45678900,
    return: 1.23  // calculated daily return %
}
```

### Moon Phase Structure
```javascript
{
    date: "2024-12-14",
    phase: "waxing_gibbous",
    illumination: 87,
    cyclePosition: 12.5
}
```

### Combined Dataset
```javascript
{
    ...stockData,
    moonPhase: "waxing_gibbous",
    moonIllumination: 87
}
```

## API Integration Details

### Alpha Vantage Integration
```javascript
// Primary endpoint
const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${apiKey}`;

// Rate limiting handling
if (data['Note']) {
    return this.getMockStockData(symbol, days);
}
```

### Moon Phase Calculation
```javascript
// Lunar cycle approximation (29.53059 days)
const cyclePosition = ((daysSinceKnownNew % lunarCycle) + lunarCycle) % lunarCycle;
const illumination = 0.5 * (1 - Math.cos(2 * Math.PI * normalizedPosition));
```

## Performance Optimizations

### Data Processing
- **Batch Processing**: 30-day datasets processed in single operations
- **Memoization**: Chart instances cached and reused
- **Lazy Loading**: Charts created only when data is available

### Network Efficiency
- **Parallel Requests**: Stock and moon data fetched simultaneously
- **Fallback Strategy**: Immediate mock data when APIs fail
- **Minimal Payloads**: Only essential data fields processed

### UI Responsiveness
- **Async Operations**: Non-blocking data loading
- **Loading States**: Visual feedback during operations
- **Error Boundaries**: Graceful failure handling

## Chart.js Implementation

### Configuration Pattern
```javascript
new Chart(ctx, {
    type: 'bar',
    data: {
        labels: phaseNames,
        datasets: [{
            data: averageReturns,
            backgroundColor: dynamicColors
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        // Dark theme styling
        plugins: { legend: { labels: { color: '#fff' } } }
    }
});
```

### Dynamic Color Mapping
```javascript
// Performance-based coloring
const colors = data.map(value => value >= 0 ? '#4CAF50' : '#F44336');

// Moon phase background colors
const phaseColors = {
    'full': 'rgba(255,255,255,0.3)',
    'new': 'rgba(0,0,0,0.3)',
    // ... other phases
};
```

## Error Handling Strategy

### API Error Handling
```javascript
try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('API request failed');
    return await response.json();
} catch (error) {
    console.warn('API error, using fallback:', error);
    return this.getFallbackData();
}
```

### User Experience
- **Progressive Enhancement**: Core functionality works without APIs
- **Informative Messages**: Clear error descriptions
- **Retry Mechanisms**: Refresh button for failed requests

## Browser Compatibility

### Required Features
- **ES6+ Support**: Classes, async/await, destructuring
- **Fetch API**: Modern HTTP requests
- **CSS Grid**: Dashboard layout
- **Canvas API**: Chart.js rendering

### Supported Browsers
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Security Considerations

### API Key Management
- Demo keys used for public deployment
- Instructions for users to get personal keys
- No sensitive data stored client-side

### Data Privacy
- No user data collection
- All processing client-side
- No cookies or tracking

## Development Workflow

### Local Development
1. Open `index.html` in browser
2. Use browser dev tools for debugging
3. Mock data automatically used when APIs fail

### Testing Strategy
- **Manual Testing**: Cross-browser compatibility
- **API Testing**: Fallback behavior verification
- **Responsive Testing**: Mobile device simulation

### Deployment
- **Static Hosting**: No server requirements
- **CDN Dependencies**: Chart.js and date-fns from CDN
- **Zero Configuration**: Works immediately after download

## Future Technical Enhancements

### Performance
- Service Worker for offline functionality
- IndexedDB for local data caching
- WebAssembly for complex calculations

### Features
- WebSocket for real-time data
- Web Workers for background processing
- Progressive Web App capabilities

### Monitoring
- Error tracking integration
- Performance metrics collection
- User analytics (privacy-compliant)