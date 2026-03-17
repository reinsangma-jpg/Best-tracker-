// F&O Manager - Manages Futures & Options trades
class FOManager {
    constructor() {
        this.trades = this.loadTrades();
    }

    loadTrades() {
        const data = localStorage.getItem('foTrades');
        return data ? JSON.parse(data) : [];
    }

    saveTrades() {
        localStorage.setItem('foTrades', JSON.stringify(this.trades));
    }

    addTrade(type, instrument, profitLoss, date, notes = '') {
        const trade = {
            id: 'fo_' + Date.now(),
            type, // futures, options
            instrument,
            profitLoss: parseFloat(profitLoss),
            date,
            notes,
            createdAt: new Date().toISOString()
        };
        
        this.trades.unshift(trade);
        this.saveTrades();
        return trade;
    }

    deleteTrade(id) {
        const index = this.trades.findIndex(t => t.id === id);
        if (index === -1) return false;
        
        this.trades.splice(index, 1);
        this.saveTrades();
        return true;
    }

    getTotalProfitLoss() {
        return this.trades.reduce((sum, trade) => sum + trade.profitLoss, 0);
    }

    getTradesByDateRange(startDate, endDate) {
        return this.trades.filter(trade => 
            trade.date >= startDate && trade.date <= endDate
        );
    }

    getMonthlyProfitLoss(year, month) {
        const monthTrades = this.trades.filter(trade => {
            const tradeDate = new Date(trade.date);
            return tradeDate.getFullYear() === year && tradeDate.getMonth() === month;
        });
        
        return monthTrades.reduce((sum, trade) => sum + trade.profitLoss, 0);
    }

    getTotalTrades() {
        return this.trades.length;
    }

    getAllTrades() {
        return this.trades;
    }
}
