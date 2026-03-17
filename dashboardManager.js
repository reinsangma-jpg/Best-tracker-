// Dashboard Manager - Handles dashboard updates and charts
class DashboardManager {
    constructor() {
        this.charts = {};
    }

    updateDashboard() {
        this.updateAccountCards();
        this.updateStatsCards();
        this.createCharts();
    }

    updateAccountCards() {
        const cashBalance = window.accountManager.getBalanceByType('cash');
        const bankBalance = window.accountManager.getBalanceByType('bank');
        const dematBalance = window.accountManager.getBalanceByType('demat');
        const stockValue = window.stockManager.getTotalCurrentValue();
        const totalNetWorth = cashBalance + bankBalance + dematBalance + stockValue;
        
        document.getElementById('cashBalance').textContent = Utils.formatCurrency(cashBalance);
        document.getElementById('bankBalance').textContent = Utils.formatCurrency(bankBalance);
        document.getElementById('dematBalance').textContent = Utils.formatCurrency(dematBalance);
        document.getElementById('totalNetWorth').textContent = Utils.formatCurrency(totalNetWorth);
    }

    updateStatsCards() {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        
        const monthlyIncome = this.getMonthlyTotal('income', currentYear, currentMonth);
        const monthlyExpense = this.getMonthlyTotal('expense', currentYear, currentMonth);
        const stockPL = window.stockManager.getTotalProfitLoss();
        const foPL = window.foManager.getTotalProfitLoss();
        
        document.getElementById('monthlyIncome').textContent = Utils.formatCurrency(monthlyIncome);
        document.getElementById('monthlyExpense').textContent = Utils.formatCurrency(monthlyExpense);
        document.getElementById('stockPL').textContent = Utils.formatCurrency(stockPL);
        document.getElementById('foPL').textContent = Utils.formatCurrency(foPL);
    }

    getMonthlyTotal(type, year, month) {
        const transactions = window.transactionManager.getTransactionsByMonth(year, month);
        return transactions
            .filter(txn => txn.type === type)
            .reduce((sum, txn) => sum + txn.amount, 0);
    }

    createCharts() {
        this.createIncomeExpenseChart();
        this.createCategoryBreakdownChart();
        this.createInvestmentChart();
    }

    createIncomeExpenseChart() {
        const ctx = document.getElementById('incomeExpenseChart');
        if (!ctx) return;
        
        const last6Months = this.getLast6MonthsData();
        
        if (this.charts.incomeExpense) {
            this.charts.incomeExpense.destroy();
        }
        
        this.charts.incomeExpense = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: last6Months.labels,
                datasets: [
                    {
                        label: 'Income',
                        data: last6Months.income,
                        backgroundColor: 'rgba(11, 163, 96, 0.8)',
                        borderColor: '#0ba360',
                        borderWidth: 2,
                        borderRadius: 8
                    },
                    {
                        label: 'Expense',
                        data: last6Months.expenses,
                        backgroundColor: 'rgba(245, 87, 108, 0.8)',
                        borderColor: '#f5576c',
                        borderWidth: 2,
                        borderRadius: 8
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                }
            }
        });
    }

    createCategoryBreakdownChart() {
        const ctx = document.getElementById('categoryChart');
        if (!ctx) return;
        
        const breakdown = window.transactionManager.getCategoryBreakdown('expense');
        
        if (this.charts.category) {
            this.charts.category.destroy();
        }
        
        this.charts.category = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(breakdown),
                datasets: [{
                    data: Object.values(breakdown),
                    backgroundColor: [
                        '#667eea', '#4facfe', '#0ba360', '#f093fb',
                        '#fa709a', '#fee140', '#30cfd0', '#a8edea'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    createInvestmentChart() {
        const ctx = document.getElementById('investmentChart');
        if (!ctx) return;
        
        const investment = window.stockManager.getTotalInvestment();
        const currentValue = window.stockManager.getTotalCurrentValue();
        
        if (this.charts.investment) {
            this.charts.investment.destroy();
        }
        
        this.charts.investment = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Investment', 'Current Value'],
                datasets: [{
                    label: 'Portfolio Value',
                    data: [investment, currentValue],
                    backgroundColor: ['#667eea', '#0ba360'],
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    getLast6MonthsData() {
        const labels = [];
        const income = [];
        const expenses = [];
        
        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            
            const month = date.toLocaleDateString('en-IN', { month: 'short' });
            labels.push(month);
            
            const monthIncome = this.getMonthlyTotal('income', date.getFullYear(), date.getMonth());
            const monthExpense = this.getMonthlyTotal('expense', date.getFullYear(), date.getMonth());
            
            income.push(monthIncome);
            expenses.push(monthExpense);
        }
        
        return { labels, income, expenses };
    }
}
