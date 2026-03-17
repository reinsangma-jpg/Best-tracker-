// Initialize all managers
window.accountManager = new AccountManager();
window.transactionManager = new TransactionManager();
window.stockManager = new StockManager();
window.foManager = new FOManager();
window.dashboardManager = new DashboardManager();

// Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = e.target.dataset.section;
        
        // Update nav
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
        
        // Update sections
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(section).classList.add('active');
        
        // Refresh section
        refreshSection(section);
    });
});

function refreshSection(section) {
    switch(section) {
        case 'dashboard':
            window.dashboardManager.updateDashboard();
            break;
        case 'accounts':
            renderAccounts();
            break;
        case 'transactions':
            renderTransactions();
            break;
        case 'investments':
            renderStocks();
            break;
        case 'fo':
            renderFOTrades();
            break;
    }
}

// Dark Mode Toggle
document.getElementById('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.getElementById('themeToggle').textContent = isDark ? '☀️' : '🌙';
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    document.getElementById('themeToggle').textContent = '☀️';
}

// ACCOUNTS SECTION
function renderAccounts() {
    const container = document.getElementById('accountsList');
    const accounts = window.accountManager.getAllAccounts();
    
    container.innerHTML = accounts.map(acc => `
        <div class="account-card">
            <h3>${acc.name}</h3>
            <p class="account-type">${acc.type}</p>
            <p class="account-balance">${Utils.formatCurrency(acc.balance)}</p>
        </div>
    `).join('');
}

// Transfer Button
document.getElementById('transferBtn').addEventListener('click', () => {
    populateTransferAccounts();
    openModal('transferModal');
});

function populateTransferAccounts() {
    const accounts = window.accountManager.getAllAccounts();
    const fromSelect = document.getElementById('transferFromAccount');
    const toSelect = document.getElementById('transferToAccount');
    
    const options = accounts.map(acc => 
        `<option value="${acc.id}">${acc.name} (${Utils.formatCurrency(acc.balance)})</option>`
    ).join('');
    
    fromSelect.innerHTML = options;
    toSelect.innerHTML = options;
}

// Transfer Form
document.getElementById('transferForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const fromAccount = formData.get('fromAccount');
    const toAccount = formData.get('toAccount');
    const amount = parseFloat(formData.get('amount'));
    
    if (fromAccount === toAccount) {
        Utils.showNotification('Cannot transfer to same account', 'error');
        return;
    }
    
    const success = window.accountManager.transfer(fromAccount, toAccount, amount);
    if (success) {
        Utils.showNotification('Transfer successful!');
        closeModal('transferModal');
        e.target.reset();
        window.dashboardManager.updateDashboard();
        refreshSection('accounts');
    }
});

// TRANSACTIONS SECTION
function renderTransactions(transactions = null) {
    const container = document.getElementById('transactionsList');
    const txns = transactions || window.transactionManager.getAllTransactions();
    
    if (txns.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 3rem; color: var(--text-secondary);">No transactions yet. Add your first transaction!</p>';
        return;
    }
    
    container.innerHTML = txns.map(txn => {
        let icon = '💰';
        let accountName = '-';
        
        if (txn.type === 'transfer') {
            icon = '🔄';
            accountName = `${txn.fromAccountName} → ${txn.toAccountName}`;
        } else {
            icon = txn.type === 'income' ? '📈' : '💸';
            const account = window.accountManager.getAccount(txn.accountId);
            accountName = account ? account.name : '-';
        }
        
        return `
            <div class="transaction-item">
                <div class="txn-icon ${txn.type}">${icon}</div>
                <div class="txn-details">
                    <h4>${txn.category || txn.notes || txn.type}</h4>
                    <p>${Utils.formatDate(txn.date)} • ${accountName}</p>
                </div>
                <div class="txn-amount ${txn.type}">
                    ${txn.type === 'expense' ? '-' : '+'}${Utils.formatCurrency(txn.amount)}
                </div>
                <div class="txn-actions">
                    <button onclick="deleteTransaction('${txn.id}')" title="Delete">🗑️</button>
                </div>
            </div>
        `;
    }).join('');
}

// Add Transaction Button
document.getElementById('addTransactionBtn').addEventListener('click', () => {
    populateTransactionAccounts();
    updateTransactionCategories();
    document.querySelector('input[name="date"]').value = Utils.getCurrentDate();
    openModal('addTransactionModal');
});

function populateTransactionAccounts() {
    const accounts = window.accountManager.getAllAccounts();
    const select = document.getElementById('txnAccount');
    select.innerHTML = accounts.map(acc => 
        `<option value="${acc.id}">${acc.name}</option>`
    ).join('');
}

function updateTransactionCategories() {
    const type = document.querySelector('input[name="type"]:checked').value;
    const select = document.getElementById('txnCategory');
    const categories = window.transactionManager.categories[type];
    select.innerHTML = categories.map(cat => 
        `<option value="${cat}">${cat}</option>`
    ).join('');
}

// Transaction Form
document.getElementById('transactionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    window.transactionManager.addTransaction(
        formData.get('type'),
        formData.get('amount'),
        formData.get('account'),
        formData.get('category'),
        formData.get('date'),
        formData.get('notes')
    );
    
    Utils.showNotification('Transaction added!');
    closeModal('addTransactionModal');
    e.target.reset();
    window.dashboardManager.updateDashboard();
    refreshSection('transactions');
});

// Delete Transaction
function deleteTransaction(id) {
    if (Utils.confirmAction('Are you sure you want to delete this transaction?')) {
        window.transactionManager.deleteTransaction(id);
        Utils.showNotification('Transaction deleted!');
        window.dashboardManager.updateDashboard();
        refreshSection('transactions');
    }
}

// Export Transactions
document.getElementById('exportTransactionsBtn').addEventListener('click', () => {
    const csv = window.transactionManager.exportToCSV();
    Utils.downloadCSV(csv, `transactions-${new Date().toISOString().split('T')[0]}.csv`);
    Utils.showNotification('Transactions exported!');
});

// Search Transactions
document.getElementById('searchTransactions').addEventListener('input', (e) => {
    const query = e.target.value;
    if (query.trim()) {
        const results = window.transactionManager.searchTransactions(query);
        renderTransactions(results);
    } else {
        renderTransactions();
    }
});

// Filter by Type
document.getElementById('filterType').addEventListener('change', (e) => {
    const type = e.target.value;
    const filtered = window.transactionManager.filterByType(type);
    renderTransactions(filtered);
});

// Filter by Month
document.getElementById('filterMonth').addEventListener('change', (e) => {
    const yearMonth = e.target.value;
    const filtered = window.transactionManager.filterByMonth(yearMonth);
    renderTransactions(filtered);
});

// INVESTMENTS SECTION
function renderStocks() {
    const container = document.getElementById('stocksList');
    const stocks = window.stockManager.getAllStocks();
    
    // Update summary
    const totalInvestment = window.stockManager.getTotalInvestment();
    const totalCurrentValue = window.stockManager.getTotalCurrentValue();
    const totalPL = window.stockManager.getTotalProfitLoss();
    
    document.getElementById('totalInvestment').textContent = Utils.formatCurrency(totalInvestment);
    document.getElementById('totalCurrentValue').textContent = Utils.formatCurrency(totalCurrentValue);
    document.getElementById('totalStockPL').textContent = Utils.formatCurrency(totalPL);
    document.getElementById('totalStockPL').className = totalPL >= 0 ? 'profit' : 'loss';
    
    if (stocks.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 3rem; color: var(--text-secondary);">No stocks yet. Add your first stock!</p>';
        return;
    }
    
    container.innerHTML = stocks.map(stock => {
        const metrics = window.stockManager.getStockMetrics(stock);
        return `
            <div class="stock-card">
                <div class="stock-header">
                    <div>
                        <div class="stock-name">${stock.companyName}</div>
                        <div class="stock-symbol">${stock.symbol}</div>
                    </div>
                </div>
                
                <div class="stock-info">
                    <div class="stock-detail">
                        <span class="stock-detail-label">Shares</span>
                        <span class="stock-detail-value">${stock.shares}</span>
                    </div>
                    <div class="stock-detail">
                        <span class="stock-detail-label">Buy Price</span>
                        <span class="stock-detail-value">${Utils.formatCurrency(stock.buyPrice)}</span>
                    </div>
                    <div class="stock-detail">
                        <span class="stock-detail-label">Current Price</span>
                        <span class="stock-detail-value">${Utils.formatCurrency(stock.currentPrice)}</span>
                    </div>
                    <div class="stock-detail">
                        <span class="stock-detail-label">Investment</span>
                        <span class="stock-detail-value">${Utils.formatCurrency(metrics.investment)}</span>
                    </div>
                </div>
                
                <div class="stock-pl ${metrics.profitLoss >= 0 ? 'profit' : 'loss'}">
                    <div class="stock-pl-label">Profit/Loss</div>
                    <div class="stock-pl-value">
                        ${Utils.formatCurrency(metrics.profitLoss)} 
                        (${metrics.profitLossPercent.toFixed(2)}%)
                    </div>
                </div>
                
                <div class="stock-actions">
                    <button class="btn-update" onclick="openUpdatePriceModal('${stock.id}', ${stock.currentPrice})">
                        Update Price
                    </button>
                    <button class="btn-delete" onclick="deleteStock('${stock.id}')">
                        Sell Stock
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Add Stock Button
document.getElementById('addStockBtn').addEventListener('click', () => {
    populateStockAccounts();
    document.querySelector('input[name="buyDate"]').value = Utils.getCurrentDate();
    openModal('addStockModal');
});

function populateStockAccounts() {
    const accounts = window.accountManager.getAccountsByType('demat');
    const select = document.getElementById('stockAccountId');
    select.innerHTML = accounts.map(acc => 
        `<option value="${acc.id}">${acc.name}</option>`
    ).join('');
}

// Stock Form
document.getElementById('stockForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    window.stockManager.addStock(
        formData.get('companyName'),
        formData.get('symbol'),
        formData.get('shares'),
        formData.get('buyPrice'),
        formData.get('currentPrice'),
        formData.get('buyDate'),
        formData.get('accountId')
    );
    
    Utils.showNotification('Stock added!');
    closeModal('addStockModal');
    e.target.reset();
    window.dashboardManager.updateDashboard();
    refreshSection('investments');
});

// Update Stock Price
function openUpdatePriceModal(stockId, currentPrice) {
    document.getElementById('updateStockId').value = stockId;
    document.getElementById('newStockPrice').value = currentPrice;
    openModal('updatePriceModal');
}

document.getElementById('updatePriceForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const stockId = document.getElementById('updateStockId').value;
    const newPrice = document.getElementById('newStockPrice').value;
    
    window.stockManager.updateCurrentPrice(stockId, newPrice);
    Utils.showNotification('Stock price updated!');
    closeModal('updatePriceModal');
    window.dashboardManager.updateDashboard();
    refreshSection('investments');
});

// Delete Stock
function deleteStock(id) {
    if (Utils.confirmAction('Are you sure you want to sell this stock?')) {
        window.stockManager.deleteStock(id);
        Utils.showNotification('Stock sold!');
        window.dashboardManager.updateDashboard();
        refreshSection('investments');
    }
}

// F&O SECTION
function renderFOTrades() {
    const container = document.getElementById('foList');
    const trades = window.foManager.getAllTrades();
    
    // Update summary
    const totalPL = window.foManager.getTotalProfitLoss();
    const totalTrades = window.foManager.getTotalTrades();
    
    document.getElementById('totalFOPL').textContent = Utils.formatCurrency(totalPL);
    document.getElementById('totalFOPL').className = totalPL >= 0 ? 'profit' : 'loss';
    document.getElementById('totalFOTrades').textContent = totalTrades;
    
    if (trades.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 3rem; color: var(--text-secondary);">No F&O trades yet. Add your first trade!</p>';
        return;
    }
    
    container.innerHTML = trades.map(trade => `
        <div class="fo-card">
            <div class="fo-icon">⚡</div>
            <div class="fo-details">
                <h4>${trade.instrument}</h4>
                <p>${Utils.formatDate(trade.date)} • ${trade.type}</p>
            </div>
            <div class="fo-pl ${trade.profitLoss >= 0 ? 'profit' : 'loss'}">
                ${Utils.formatCurrency(trade.profitLoss)}
            </div>
            <div class="fo-actions">
                <button onclick="deleteFOTrade('${trade.id}')" title="Delete">🗑️</button>
            </div>
        </div>
    `).join('');
}

// Add F&O Trade Button
document.getElementById('addFOBtn').addEventListener('click', () => {
    document.querySelector('#foForm input[name="date"]').value = Utils.getCurrentDate();
    openModal('addFOModal');
});

// F&O Form
document.getElementById('foForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    window.foManager.addTrade(
        formData.get('type'),
        formData.get('instrument'),
        formData.get('profitLoss'),
        formData.get('date'),
        formData.get('notes')
    );
    
    Utils.showNotification('F&O trade added!');
    closeModal('addFOModal');
    e.target.reset();
    window.dashboardManager.updateDashboard();
    refreshSection('fo');
});

// Delete F&O Trade
function deleteFOTrade(id) {
    if (Utils.confirmAction('Are you sure you want to delete this trade?')) {
        window.foManager.deleteTrade(id);
        Utils.showNotification('Trade deleted!');
        window.dashboardManager.updateDashboard();
        refreshSection('fo');
    }
}

// Initial load
window.dashboardManager.updateDashboard();
