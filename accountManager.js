// Account Manager - Manages all accounts (Cash, Bank, Demat)
class AccountManager {
    constructor() {
        this.accounts = this.loadAccounts();
        this.initializeDefaultAccounts();
    }

    loadAccounts() {
        const data = localStorage.getItem('accounts');
        return data ? JSON.parse(data) : [];
    }

    saveAccounts() {
        localStorage.setItem('accounts', JSON.stringify(this.accounts));
    }

    initializeDefaultAccounts() {
        if (this.accounts.length === 0) {
            this.addAccount('Cash', 'cash', 0);
            this.addAccount('Main Bank Account', 'bank', 0);
            this.addAccount('Demat Account', 'demat', 0);
        }
    }

    addAccount(name, type, initialBalance = 0) {
        const account = {
            id: 'acc_' + Date.now(),
            name,
            type,
            balance: parseFloat(initialBalance),
            createdAt: new Date().toISOString()
        };
        this.accounts.push(account);
        this.saveAccounts();
        return account;
    }

    getAccount(id) {
        return this.accounts.find(acc => acc.id === id);
    }

    getAccountsByType(type) {
        return this.accounts.filter(acc => acc.type === type);
    }

    updateBalance(accountId, amount, operation = 'add') {
        const account = this.getAccount(accountId);
        if (!account) return false;
        
        if (operation === 'add') {
            account.balance += parseFloat(amount);
        } else {
            account.balance -= parseFloat(amount);
        }
        
        this.saveAccounts();
        return true;
    }

    transfer(fromAccountId, toAccountId, amount) {
        const fromAccount = this.getAccount(fromAccountId);
        const toAccount = this.getAccount(toAccountId);
        
        if (!fromAccount || !toAccount) {
            Utils.showNotification('Invalid accounts selected', 'error');
            return false;
        }
        
        if (fromAccount.balance < amount) {
            Utils.showNotification('Insufficient balance', 'error');
            return false;
        }
        
        fromAccount.balance -= parseFloat(amount);
        toAccount.balance += parseFloat(amount);
        
        this.saveAccounts();
        
        // Record as transaction
        if (window.transactionManager) {
            window.transactionManager.recordTransfer(fromAccountId, toAccountId, amount);
        }
        
        return true;
    }

    getTotalBalance() {
        return this.accounts.reduce((sum, acc) => sum + acc.balance, 0);
    }

    getBalanceByType(type) {
        return this.accounts
            .filter(acc => acc.type === type)
            .reduce((sum, acc) => sum + acc.balance, 0);
    }

    getAllAccounts() {
        return this.accounts;
    }
}
