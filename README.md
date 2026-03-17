# MoneyFlow Advanced - Personal Finance Manager

A comprehensive real-time personal finance management system with account management, transaction tracking, stock portfolio, and F&O trades.

## 🌟 Features

### 1. Account System
- **Multiple Account Types**: Cash, Bank, and Demat accounts
- **Account Transfers**: Transfer money between accounts seamlessly
- **Real-time Balance Updates**: All balances update automatically

### 2. Transaction Management
- **Income & Expense Tracking**: Record all your financial transactions
- **Categories**: Organized categories for better tracking
  - Income: Salary, Business, Investment Returns, Freelance, Gift, Other
  - Expense: Food & Dining, Transport, Shopping, Bills, Entertainment, Health, Education, Groceries, Rent, Other
- **Search & Filter**: Find transactions by text, type, or month
- **Export to CSV**: Download all transaction data

### 3. Stock Portfolio Tracker
- **Add Stocks**: Track company name, symbol, shares, buy price, current price
- **Real-time P/L**: Automatic profit/loss calculation
- **Update Prices**: Manually update current stock prices (LTP)
- **Portfolio Metrics**: 
  - Total Investment
  - Current Value
  - Profit/Loss (₹ and %)

### 4. F&O (Futures & Options)
- **Trade Recording**: Log Futures and Options trades
- **P/L Tracking**: Track profit/loss for each trade
- **Total Statistics**: View total F&O performance

### 5. Advanced Dashboard
- **Account Overview**: Cash, Bank, Demat balances at a glance
- **Net Worth**: Total portfolio value including stocks
- **Monthly Stats**: Income, Expenses, Stock P/L, F&O P/L
- **Interactive Charts**:
  - Income vs Expense (Last 6 Months)
  - Expense Breakdown by Category
  - Investment Portfolio Comparison

### 6. Additional Features
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Local Storage**: All data persists in browser
- **Liquid Morphism UI**: Beautiful, modern glassmorphism design
- **Monthly Reports**: Automatic calculation of monthly data

## 🚀 Getting Started

### Installation
1. Download all files to a folder
2. Open `index.html` in a modern browser
3. Start managing your finances!

**No server required** - runs entirely in your browser.

### File Structure
```
moneyflow-advanced/
├── index.html                    # Main HTML file
├── css/
│   └── style.css                 # Liquid morphism design
├── js/
│   ├── app.js                    # Main application logic
│   ├── accountManager.js         # Account management
│   ├── transactionManager.js     # Transaction handling
│   ├── stockManager.js           # Stock portfolio
│   ├── foManager.js              # F&O trades
│   ├── dashboardManager.js       # Dashboard & charts
│   └── utils.js                  # Utility functions
└── README.md                     # Documentation
```

## 📖 How to Use

### Adding Accounts
Accounts are automatically created on first load:
- Cash
- Main Bank Account
- Demat Account

### Transferring Money
1. Go to **Accounts** section
2. Click **Transfer Money**
3. Select From/To accounts
4. Enter amount
5. Click **Transfer**

### Adding Transactions
1. Go to **Transactions** section
2. Click **+ Add Transaction**
3. Select type (Income/Expense)
4. Choose account and category
5. Enter amount, date, and notes
6. Click **Add Transaction**

### Managing Stocks
1. Go to **Investments** section
2. Click **+ Add Stock**
3. Enter company details, shares, prices
4. Select demat account
5. Click **Add Stock**

**Updating Stock Price:**
1. Click **Update Price** on any stock card
2. Enter new current price
3. P/L automatically recalculates

**Selling Stock:**
1. Click **Sell Stock**
2. Current value returns to demat account

### Recording F&O Trades
1. Go to **F&O** section
2. Click **+ Add F&O Trade**
3. Select type (Futures/Options)
4. Enter instrument name
5. Enter profit/loss amount
6. Click **Add Trade**

### Exporting Data
1. Go to **Transactions**
2. Click **📊 Export CSV**
3. Download transactions as CSV file

### Dark Mode
Click the moon/sun icon in the navigation to toggle between light and dark themes.

## 💾 Data Storage

All data is stored in browser's **LocalStorage**:
- `accounts` - All account data
- `transactions` - All transactions
- `stocks` - Stock portfolio
- `foTrades` - F&O trades
- `theme` - Theme preference

**Backup Your Data:**
- Export transactions regularly
- Clear browser data will delete everything
- No cloud backup (privacy-focused)

## 📊 Dashboard Metrics

### Account Cards
- **Cash Balance**: Total cash across all cash accounts
- **Bank Balance**: Total bank account balance
- **Demat Balance**: Demat account balance
- **Net Worth**: Total of all accounts + stock value

### Stats Cards
- **Monthly Income**: Total income for current month
- **Monthly Expense**: Total expenses for current month
- **Stock P/L**: Total profit/loss from stocks
- **F&O P/L**: Total profit/loss from F&O trades

### Charts
- **Income vs Expense**: Bar chart showing last 6 months
- **Expense Breakdown**: Doughnut chart by category
- **Investment Portfolio**: Investment vs Current Value

## 🎨 Design Features

### Liquid Morphism
- Flowing gradient backgrounds
- Glassmorphism cards with backdrop blur
- Smooth animations
- Organic shapes and transitions

### Color Scheme
- Purple gradients for primary actions
- Blue for bank/cash
- Green for income/profits
- Pink/Red for expenses/losses
- Orange for net worth

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Liquid morphism design, animations
- **JavaScript (ES6+)**: Class-based architecture
- **Chart.js**: Interactive charts
- **LocalStorage API**: Data persistence

### Browser Compatibility
- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

### Performance
- Lightweight (< 500KB total)
- No external dependencies (except Chart.js)
- Fast loading and responsive

## 📱 Mobile Support

Fully responsive design works on:
- Mobile phones (iOS/Android)
- Tablets
- Desktop browsers

Optimized touch targets and simplified layout for mobile.

## 🔒 Privacy & Security

- **100% Client-Side**: All data stays on your device
- **No Server**: No data sent anywhere
- **No Tracking**: No analytics or tracking
- **No Login**: No account required
- **Local Only**: Data only in browser storage

**Security Recommendations:**
- Don't use on public/shared computers
- Regular backups via CSV export
- Clear data when done on shared devices

## 📝 Use Cases

### Personal Finance
- Track daily expenses
- Monitor income sources
- Manage multiple accounts
- Budget planning

### Investment Tracking
- Stock portfolio management
- F&O trade journal
- P/L calculation
- Performance monitoring

### Business Use
- Freelancer income tracking
- Business expense management
- Cash flow monitoring

## ⚠️ Disclaimer

This application is for personal financial tracking only. It does not:
- Provide financial advice
- Connect to banks or brokers
- Sync with real accounts
- Guarantee accuracy of calculations

Always consult financial professionals for investment decisions.

## 🎯 Future Enhancements (Potential)

- Cloud backup option
- Multi-currency support
- Bill reminders
- Budget goals
- Recurring transactions
- Advanced analytics
- PDF reports
- Data import

## 👨‍💻 Developer

**Reinhard Son Sangma**
- B.A 4th Semester, Raha College
- Dalimbari, West Karbi Anglong, Assam

## 📄 License

Free for personal use. Modify as needed.

## 🆘 Support

For issues or questions:
1. Check this README
2. Review the code comments
3. Test in different browser

---

**Version**: 2.0.0  
**Last Updated**: March 2026  
**Design**: Liquid Morphism 💧

Made with ❤️ by Reinhard Son Sangma
