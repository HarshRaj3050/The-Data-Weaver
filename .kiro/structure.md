# Project Structure: Lunar Stocks Dashboard

## Directory Layout

```
lunar-stocks-dashboard/
├── .kiro/                      # Kiro project documentation
│   ├── product.md             # Product specification
│   ├── structure.md           # This file - project structure
│   └── tech.md                # Technical documentation
├── api/                       # API integration modules
│   ├── stocks.js              # Stock data fetching & processing
│   └── moon.js                # Moon phase calculations & API
├── index.html                 # Main dashboard interface
├── style.css                  # Styling and responsive design
├── script.js                  # Main application logic
└── README.md                  # User documentation
```

## File Responsibilities

### Core Application Files

#### `index.html`
- **Purpose**: Main dashboard interface and layout
- **Key Elements**:
  - Header with title and description
  - Stock selection controls
  - Dashboard grid with 4 main cards
  - Chart canvas elements
  - Footer with disclaimers
- **Dependencies**: Chart.js CDN, date-fns library

#### `style.css`
- **Purpose**: Visual design and responsive layout
- **Key Features**:
  - Gradient background with glassmorphism effects
  - CSS Grid dashboard layout
  - Responsive breakpoints for mobile
  - Chart styling and animations
  - Loading and error state styles

#### `script.js`
- **Purpose**: Main application orchestration
- **Core Class**: `LunarStocksDashboard`
- **Responsibilities**:
  - Event handling and user interactions
  - Data coordination between APIs
  - Chart creation and updates
  - Insight calculations and display
  - Error handling and loading states

### API Integration Layer

#### `api/stocks.js`
- **Purpose**: Stock market data integration
- **Core Class**: `StockAPI`
- **Key Methods**:
  - `getStockData()`: Fetch historical stock prices
  - `getMockStockData()`: Generate realistic fallback data
  - `calculateDailyReturn()`: Compute percentage changes
- **Data Sources**: Alpha Vantage API with mock fallback

#### `api/moon.js`
- **Purpose**: Lunar phase data and calculations
- **Core Class**: `MoonAPI`
- **Key Methods**:
  - `getMoonPhases()`: Fetch lunar data from API
  - `calculateMoonPhases()`: Mathematical lunar calculations
  - `addMoonPhaseToStockData()`: Combine datasets
- **Data Sources**: FarmSense API with astronomical calculations

## Data Flow Architecture

```
User Interaction
       ↓
LunarStocksDashboard (script.js)
       ↓
┌─────────────────┬─────────────────┐
│   StockAPI      │    MoonAPI      │
│  (stocks.js)    │   (moon.js)     │
└─────────────────┴─────────────────┘
       ↓                 ↓
┌─────────────────┬─────────────────┐
│ Alpha Vantage   │  FarmSense API  │
│ API / Mock Data │ / Calculations  │
└─────────────────┴─────────────────┘
       ↓
Combined Dataset
       ↓
Chart.js Visualizations
```

## Component Interactions

### Initialization Flow
1. `LunarStocksDashboard` constructor creates API instances
2. Event listeners attached to UI controls
3. Initial data load triggered
4. Current moon phase displayed

### Data Update Flow
1. User selects new stock or clicks refresh
2. Parallel API calls to stock and moon services
3. Data combination and processing
4. Chart updates and insight calculations
5. UI state management (loading/error/success)

## State Management

### Application State
- `currentStock`: Selected stock symbol
- `stockData`: Historical price data array
- `moonPhases`: Lunar cycle data array
- `combinedData`: Merged dataset with returns
- `charts`: Chart.js instance references

### UI State
- Loading indicators during data fetch
- Error messages for API failures
- Chart responsiveness and updates
- Mobile-friendly responsive behavior

## Extension Points

### Adding New Data Sources
1. Create new API class in `/api/` directory
2. Implement standard data format methods
3. Integrate in main dashboard class
4. Add corresponding chart visualizations

### Adding New Visualizations
1. Add canvas element to `index.html`
2. Create chart method in `LunarStocksDashboard`
3. Style chart in `style.css`
4. Wire up data processing pipeline

### Adding New Insights
1. Extend insight calculation methods
2. Add UI elements for display
3. Update styling for new components
4. Integrate with data update flow