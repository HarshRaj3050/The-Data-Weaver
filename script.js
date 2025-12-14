// Main dashboard logic
class LunarStocksDashboard {
    constructor() {
        this.stockAPI = new StockAPI();
        this.moonAPI = new MoonAPI();
        this.currentStock = 'AAPL';
        this.stockData = [];
        this.moonPhases = [];
        this.charts = {};
        
        this.init();
    }

    async init() {
        this.setupEventListeners();
        await this.loadData();
        this.updateCurrentMoonDisplay();
    }

    setupEventListeners() {
        document.getElementById('stockSelect').addEventListener('change', (e) => {
            this.currentStock = e.target.value;
            this.loadData();
        });

        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.loadData();
        });
    }

    async loadData() {
        try {
            this.showLoading();
            
            // Get date range (last 30 days)
            const endDate = new Date();
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - 30);
            
            // Load stock and moon data in parallel
            const [stockData, moonPhases] = await Promise.all([
                this.stockAPI.getStockData(this.currentStock, 30),
                this.moonAPI.getMoonPhases(startDate, endDate)
            ]);
            
            this.stockData = this.stockAPI.calculateDailyReturn(stockData);
            this.moonPhases = moonPhases;
            
            // Combine the data
            this.combinedData = this.moonAPI.addMoonPhaseToStockData(this.stockData, this.moonPhases);
            
            this.updateCharts();
            this.updateInsights();
            this.hideLoading();
            
        } catch (error) {
            console.error('Error loading data:', error);
            this.showError('Failed to load data. Please try again.');
        }
    }

    updateCurrentMoonDisplay() {
        const currentMoon = this.moonAPI.getCurrentMoonPhase();
        
        document.querySelector('.moon-icon').textContent = this.moonAPI.getMoonEmoji(currentMoon.phase);
        document.getElementById('moonPhase').textContent = this.moonAPI.getPhaseName(currentMoon.phase);
        document.getElementById('moonIllumination').textContent = `${currentMoon.illumination}% illuminated`;
    }

    updateCharts() {
        this.createPhasePerformanceChart();
        this.createTimelineChart();
    }

    createPhasePerformanceChart() {
        const ctx = document.getElementById('phaseChart').getContext('2d');
        
        // Group returns by moon phase
        const phaseReturns = {};
        this.combinedData.forEach(day => {
            if (!phaseReturns[day.moonPhase]) {
                phaseReturns[day.moonPhase] = [];
            }
            phaseReturns[day.moonPhase].push(day.return);
        });
        
        // Calculate average returns for each phase
        const phaseAverages = {};
        Object.keys(phaseReturns).forEach(phase => {
            const returns = phaseReturns[phase];
            phaseAverages[phase] = returns.reduce((sum, ret) => sum + ret, 0) / returns.length;
        });
        
        const labels = Object.keys(phaseAverages).map(phase => this.moonAPI.getPhaseName(phase));
        const data = Object.values(phaseAverages);
        const colors = data.map(value => value >= 0 ? '#4CAF50' : '#F44336');
        
        if (this.charts.phaseChart) {
            this.charts.phaseChart.destroy();
        }
        
        this.charts.phaseChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Average Daily Return (%)',
                    data: data,
                    backgroundColor: colors,
                    borderColor: colors,
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#fff' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { color: '#fff' },
                        grid: { color: 'rgba(255,255,255,0.1)' }
                    },
                    x: {
                        ticks: { color: '#fff' },
                        grid: { color: 'rgba(255,255,255,0.1)' }
                    }
                }
            }
        });
    }

    createTimelineChart() {
        const ctx = document.getElementById('timelineChart').getContext('2d');
        
        const dates = this.combinedData.map(day => day.date);
        const prices = this.combinedData.map(day => day.close);
        const moonPhases = this.combinedData.map(day => day.moonPhase);
        
        // Create background colors based on moon phase
        const backgroundColors = moonPhases.map(phase => {
            const phaseColors = {
                'new': 'rgba(0,0,0,0.3)',
                'waxing_crescent': 'rgba(255,255,0,0.1)',
                'first_quarter': 'rgba(255,255,0,0.2)',
                'waxing_gibbous': 'rgba(255,255,0,0.3)',
                'full': 'rgba(255,255,255,0.3)',
                'waning_gibbous': 'rgba(255,255,0,0.3)',
                'last_quarter': 'rgba(255,255,0,0.2)',
                'waning_crescent': 'rgba(255,255,0,0.1)'
            };
            return phaseColors[phase] || 'rgba(128,128,128,0.1)';
        });
        
        if (this.charts.timelineChart) {
            this.charts.timelineChart.destroy();
        }
        
        this.charts.timelineChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dates,
                datasets: [{
                    label: `${this.currentStock} Price ($)`,
                    data: prices,
                    borderColor: '#00BCD4',
                    backgroundColor: 'rgba(0,188,212,0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#fff' }
                    },
                    tooltip: {
                        callbacks: {
                            afterLabel: (context) => {
                                const index = context.dataIndex;
                                const phase = moonPhases[index];
                                return `Moon: ${this.moonAPI.getPhaseName(phase)} ${this.moonAPI.getMoonEmoji(phase)}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        ticks: { color: '#fff' },
                        grid: { color: 'rgba(255,255,255,0.1)' }
                    },
                    x: {
                        ticks: { 
                            color: '#fff',
                            maxTicksLimit: 10
                        },
                        grid: { color: 'rgba(255,255,255,0.1)' }
                    }
                }
            }
        });
    }

    updateInsights() {
        // Calculate insights
        const phaseReturns = {};
        this.combinedData.forEach(day => {
            if (!phaseReturns[day.moonPhase]) {
                phaseReturns[day.moonPhase] = [];
            }
            phaseReturns[day.moonPhase].push(day.return);
        });
        
        const phaseAverages = {};
        Object.keys(phaseReturns).forEach(phase => {
            const returns = phaseReturns[phase];
            phaseAverages[phase] = returns.reduce((sum, ret) => sum + ret, 0) / returns.length;
        });
        
        // Find best and worst phases
        let bestPhase = null;
        let worstPhase = null;
        let bestReturn = -Infinity;
        let worstReturn = Infinity;
        
        Object.entries(phaseAverages).forEach(([phase, avgReturn]) => {
            if (avgReturn > bestReturn) {
                bestReturn = avgReturn;
                bestPhase = phase;
            }
            if (avgReturn < worstReturn) {
                worstReturn = avgReturn;
                worstPhase = phase;
            }
        });
        
        // Full moon effect
        const fullMoonReturns = phaseReturns['full'] || [];
        const fullMoonAvg = fullMoonReturns.length > 0 
            ? fullMoonReturns.reduce((sum, ret) => sum + ret, 0) / fullMoonReturns.length 
            : 0;
        
        // Update UI
        document.getElementById('bestPhase').textContent = bestPhase 
            ? `${this.moonAPI.getPhaseName(bestPhase)} (+${bestReturn.toFixed(2)}%)`
            : 'N/A';
            
        document.getElementById('worstPhase').textContent = worstPhase 
            ? `${this.moonAPI.getPhaseName(worstPhase)} (${worstReturn.toFixed(2)}%)`
            : 'N/A';
            
        document.getElementById('fullMoonEffect').textContent = fullMoonReturns.length > 0
            ? `${fullMoonAvg >= 0 ? '+' : ''}${fullMoonAvg.toFixed(2)}% avg`
            : 'No data';
    }

    showLoading() {
        // Add loading states to cards
        document.querySelectorAll('.card').forEach(card => {
            if (!card.querySelector('.loading')) {
                const loading = document.createElement('div');
                loading.className = 'loading';
                loading.textContent = 'Loading...';
                card.appendChild(loading);
            }
        });
    }

    hideLoading() {
        document.querySelectorAll('.loading').forEach(el => el.remove());
    }

    showError(message) {
        this.hideLoading();
        document.querySelectorAll('.card').forEach(card => {
            const error = document.createElement('div');
            error.className = 'error';
            error.textContent = message;
            card.appendChild(error);
        });
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    new LunarStocksDashboard();
});