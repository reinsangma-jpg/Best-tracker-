// Stock Manager - Manages stock portfolio
class StockManager {
    constructor() {
        this.stocks = this.loadStocks();
    }

    loadStocks() {
        const data = localStorage.getItem('stocks');
        return data ? JSON.parse(data) : [];
    }

    saveStocks() {
        localStorage.setItem('stocks', JSON.stringify(this.stocks));
    }

    addStock(companyName, symbol, shares, buyPrice, currentPrice, buyDate, accountId) {
        const stock = {
            id: 'stock_' + Date.now(),
            companyName,
            symbol: symbol.toUpperCase(),
            shares: parseInt(shares),
            buyPrice: parseFloat(buyPrice),
            currentPrice: parseFloat(currentPrice),
            buyDate,
            accountId,
            addedAt: new Date().toISOString()
        };
        
        this.stocks.push(stock);
        this.saveStocks();
        
        // Deduct from demat account
        const totalCost = stock.shares * stock.buyPrice;
        window.accountManager.updateBalance(accountId, totalCost, 'subtract');
        
        return stock;
    }

    updateStock(id, updates) {
        const stock = this.stocks.find(s => s.id === id);
        if (!stock) return false;
        
        Object.assign(stock, updates);
        this.saveStocks();
        return true;
    }

    deleteStock(id) {
        const index = this.stocks.findIndex(s => s.id === id);
        if (index === -1) return false;
        
        const stock = this.stocks[index];
        
        // Add current value back to demat account
        const currentValue = stock.shares * stock.currentPrice;
        window.accountManager.updateBalance(stock.accountId, currentValue, 'add');
        
        this.stocks.splice(index, 1);
        this.saveStocks();
        return true;
    }

    updateCurrentPrice(id, newPrice) {
        return this.updateStock(id, { currentPrice: parseFloat(newPrice) });
    }

    getStockMetrics(stock) {
        const investment = stock.shares * stock.buyPrice;
        const currentValue = stock.shares * stock.currentPrice;
        const profitLoss = currentValue - investment;
        const profitLossPercent = (profitLoss / investment) * 100;
        
        return {
            investment,
            currentValue,
            profitLoss,
            profitLossPercent
        };
    }

    getTotalInvestment() {
        return this.stocks.reduce((sum, stock) => 
            sum + (stock.shares * stock.buyPrice), 0
        );
    }

    getTotalCurrentValue() {
        return this.stocks.reduce((sum, stock) => 
            sum + (stock.shares * stock.currentPrice), 0
        );
    }

    getTotalProfitLoss() {
        return this.getTotalCurrentValue() - this.getTotalInvestment();
    }

    getAllStocks() {
        return this.stocks;
    }
}
