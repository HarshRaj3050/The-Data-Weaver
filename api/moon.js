// Moon phase API functions
class MoonAPI {
    constructor() {
        // Using a free lunar API service
        this.baseUrl = 'https://api.farmsense.net/v1/moonphases/';
    }

    async getMoonPhases(startDate, endDate) {
        try {
            const start = startDate.getTime() / 1000;
            const end = endDate.getTime() / 1000;
            
            const url = `${this.baseUrl}?d1=${start}&d2=${end}`;
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error('Moon API request failed');
            }
            
            const data = await response.json();
            return this.processMoonData(data);
            
        } catch (error) {
            console.warn('Moon API error, using calculated data:', error);
            return this.calculateMoonPhases(startDate, endDate);
        }
    }

    processMoonData(apiData) {
        return apiData.map(phase => ({
            date: new Date(phase.Timestamp * 1000).toISOString().split('T')[0],
            phase: this.normalizePhase(phase.Phase),
            timestamp: phase.Timestamp
        }));
    }

    normalizePhase(phase) {
        const phaseMap = {
            'New Moon': 'new',
            'Waxing Crescent': 'waxing_crescent',
            'First Quarter': 'first_quarter',
            'Waxing Gibbous': 'waxing_gibbous',
            'Full Moon': 'full',
            'Waning Gibbous': 'waning_gibbous',
            'Last Quarter': 'last_quarter',
            'Waning Crescent': 'waning_crescent'
        };
        return phaseMap[phase] || 'unknown';
    }

    // Fallback calculation using lunar cycle approximation
    calculateMoonPhases(startDate, endDate) {
        const phases = [];
        const lunarCycle = 29.53059; // days
        const knownNewMoon = new Date('2024-01-11'); // Known new moon date
        
        let currentDate = new Date(startDate);
        
        while (currentDate <= endDate) {
            const daysSinceKnownNew = (currentDate - knownNewMoon) / (1000 * 60 * 60 * 24);
            const cyclePosition = ((daysSinceKnownNew % lunarCycle) + lunarCycle) % lunarCycle;
            
            const phase = this.getPhaseFromCyclePosition(cyclePosition);
            const illumination = this.getIlluminationFromCyclePosition(cyclePosition);
            
            phases.push({
                date: currentDate.toISOString().split('T')[0],
                phase: phase,
                illumination: Math.round(illumination * 100),
                cyclePosition: cyclePosition
            });
            
            currentDate.setDate(currentDate.getDate() + 1);
        }
        
        return phases;
    }

    getPhaseFromCyclePosition(position) {
        if (position < 1.84566) return 'new';
        if (position < 5.53699) return 'waxing_crescent';
        if (position < 9.22831) return 'first_quarter';
        if (position < 12.91963) return 'waxing_gibbous';
        if (position < 16.61096) return 'full';
        if (position < 20.30228) return 'waning_gibbous';
        if (position < 23.99361) return 'last_quarter';
        if (position < 27.68493) return 'waning_crescent';
        return 'new';
    }

    getIlluminationFromCyclePosition(position) {
        // Approximate illumination based on cycle position
        const normalizedPosition = position / 29.53059;
        return 0.5 * (1 - Math.cos(2 * Math.PI * normalizedPosition));
    }

    getCurrentMoonPhase() {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const phases = this.calculateMoonPhases(today, tomorrow);
        return phases[0];
    }

    getMoonEmoji(phase) {
        const emojiMap = {
            'new': '🌑',
            'waxing_crescent': '🌒',
            'first_quarter': '🌓',
            'waxing_gibbous': '🌔',
            'full': '🌕',
            'waning_gibbous': '🌖',
            'last_quarter': '🌗',
            'waning_crescent': '🌘'
        };
        return emojiMap[phase] || '🌙';
    }

    getPhaseName(phase) {
        const nameMap = {
            'new': 'New Moon',
            'waxing_crescent': 'Waxing Crescent',
            'first_quarter': 'First Quarter',
            'waxing_gibbous': 'Waxing Gibbous',
            'full': 'Full Moon',
            'waning_gibbous': 'Waning Gibbous',
            'last_quarter': 'Last Quarter',
            'waning_crescent': 'Waning Crescent'
        };
        return nameMap[phase] || 'Unknown';
    }

    // Add moon phase to stock data
    addMoonPhaseToStockData(stockData, moonPhases) {
        return stockData.map(stock => {
            const moonPhase = moonPhases.find(moon => moon.date === stock.date);
            return {
                ...stock,
                moonPhase: moonPhase ? moonPhase.phase : 'unknown',
                moonIllumination: moonPhase ? moonPhase.illumination : 0
            };
        });
    }
}