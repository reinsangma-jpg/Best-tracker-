// Transaction Manager - Manages income, expense, and transfer transactions
class TransactionManager {
    constructor() {
        this.transactions = this.loadTransactions();
        this.categories = {
            income: ['Salary', 'Business', 'Investment Returns', 'Freelance', 'Gift', 'Other'],
            expense: ['Food & Dining', 'Transport', 'Shopping', 'Bills & Utilities', 'Entertainment', 'Health', 'Education', 'Groceries', 'Rent', 'Other']
        };
    }

    loadTransactions() {
        const data = localStorage.getItem('transactions');
        return data ? JSON.parse(data) : [];
    }

    saveTransactions() {
        localStorage.setItem('transactions', JSON.stringify(this.transactions));
    }

    addTransaction(type, amount, accountId, category, date, notes = '') {
        const transaction = {
            id: 'txn_' + Date.now(),
            type, // income, expense, transfer
            amount: parseFloat(amount),
            accountId,
            category,
            date,
            notes,
            createdAt: new Date().toISOString()
        };
        
        this.transactions.unshift(transaction);
        this.saveTransactions();
        
        // Update account balance
        if (type === 'income') {
            window.accountManager.updateBalance(accountId, amount, 'add');
        } else if (type === 'expense') {
            window.accountManager.updateBalance(accountId, amount, 'subtract');
        }
        
        return transaction;
    }

    recordTransfer(fromAccountId, toAccountId, amount) {
        const fromAccount = window.accountManager.getAccount(fromAccountId);
        const toAccount = window.accountManager.getAccount(toAccountId);
        
        const transaction = {
            id: 'txn_' + Date.now(),
            type: 'transfer',
            amount: parseFloat(amount),
            fromAccountId,
            toAccountId,
            fromAccountName: fromAccount.name,
            toAccountName: toAccount.name,
            date: new Date().toISOString().split('T')[0],
            notes: `Transfer from ${fromAccount.name} to ${toAccount.name}`,
            createdAt: new Date().toISOString()
        };
        
        this.transactions.unshift(transaction);
        this.saveTransactions();
        return transaction;
    }

    deleteTransaction(id) {
        const index = this.transactions.findIndex(txn => txn.id === id);
        if (index === -1) return false;
        
        const txn = this.transactions[index];
        
        // Reverse balance changes
        if (txn.type === 'income') {
            window.accountManager.updateBalance(txn.accountId, txn.amount, 'subtract');
        } else if (txn.type === 'expense') {
            window.accountManager.updateBalance(txn.accountId, txn.amount, 'add');
        } else if (txn.type === 'transfer') {
            window.accountManager.updateBalance(txn.fromAccountId, txn.amount, 'add');
            window.accountManager.updateBalance(txn.toAccountId, txn.amount, 'subtract');
        }
        
        this.transactions.splice(index, 1);
        this.saveTransactions();
        return true;
    }

    getTransactionsByAccount(accountId) {
        return this.transactions.filter(txn => 
            txn.accountId === accountId || 
            txn.fromAccountId === accountId || 
            txn.toAccountId === accountId
        );
    }

    getTransactionsByDateRange(startDate, endDate) {
        return this.transactions.filter(txn => 
            txn.date >= startDate && txn.date <= endDate
        );
    }

    getTransactionsByMonth(year, month) {
        return this.transactions.filter(txn => {
            const txnDate = new Date(txn.date);
            return txnDate.getFullYear() === year && txnDate.getMonth() === month;
        });
    }

    getTotalByType(type, startDate = null, endDate = null) {
        let filtered = this.transactions.filter(txn => txn.type === type);
        
        if (startDate && endDate) {
            filtered = filtered.filter(txn => txn.date >= startDate && txn.date <= endDate);
        }
        
        return filtered.reduce((sum, txn) => sum + txn.amount, 0);
    }

    getCategoryBreakdown(type) {
        const breakdown = {};
        this.transactions
            .filter(txn => txn.type === type)
            .forEach(txn => {
                breakdown[txn.category] = (breakdown[txn.category] || 0) + txn.amount;
            });
        return breakdown;
    }

    searchTransactions(query) {
        const lowerQuery = query.toLowerCase();
        return this.transactions.filter(txn => 
            (txn.notes && txn.notes.toLowerCase().includes(lowerQuery)) ||
            (txn.category && txn.category.toLowerCase().includes(lowerQuery)) ||
            (txn.amount && txn.amount.toString().includes(query))
        );
    }

    filterByType(type) {
        if (type === 'all') return this.transactions;
        return this.transactions.filter(txn => txn.type === type);
    }

    filterByMonth(yearMonth) {
        if (!yearMonth) return this.transactions;
        const [year, month] = yearMonth.split('-');
        return this.transactions.filter(txn => {
            const txnDate = new Date(txn.date);
            return txnDate.getFullYear() === parseInt(year) && 
                   txnDate.getMonth() === parseInt(month) - 1;
        });
    }

    exportToCSV() {
        const headers = ['Date', 'Type', 'Category', 'Amount', 'Account', 'Notes'];
        const rows = this.transactions.map(txn => {
            let account = '-';
            if (txn.type === 'transfer') {
                account = `${txn.fromAccountName} → ${txn.toAccountName}`;
            } else {
                const acc = window.accountManager.getAccount(txn.accountId);
                account = acc ? acc.name : '-';
            }
            
            return [
                txn.date,
                txn.type,
                txn.category || '-',
                txn.amount,
                account,
                txn.notes || '-'
            ];
        });
        
        const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
        return csv;
    }

    getAllTransactions() {
        return this.transactions;
    }
}
