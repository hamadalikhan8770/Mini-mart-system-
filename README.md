# Mini-Mart Management System

A complete, production-ready Point of Sale (POS) and Inventory Management System built with vanilla JavaScript, HTML, and CSS.

## Features

✅ **Dashboard** - Real-time analytics and KPIs
✅ **Inventory Management** - Add, edit, delete products with stock tracking
✅ **Point of Sale** - Quick sales processing with barcode scanner support
✅ **Sales History** - Complete transaction logs with filtering
✅ **Advanced Reports** - Daily/weekly/monthly analytics with charts
✅ **Barcode Scanner** - USB barcode scanner integration
✅ **Data Persistence** - Local storage (works offline)
✅ **Backup & Restore** - Easy data backup and recovery
✅ **Mobile Responsive** - Works on desktop, tablet, and mobile

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Charts**: Chart.js
- **Styling**: Bootstrap 5
- **Icons**: Font Awesome 6
- **Storage**: Browser LocalStorage
- **Backend**: Express.js (optional, for serving files)

## Project Structure

```
mini-mart-system/
├── public/
│   ├── index.html              # Main HTML file
│   ├── css/
│   │   └── style.css           # All styles
│   └── js/
│       ├── app.js              # Main application logic
│       └── modules/
│           ├── utils.js        # Utility functions
│           ├── products.js     # Product management
│           ├── transactions.js # Transaction management
│           └── charts.js       # Chart functionality
├── server.js                   # Express server
├── package.json                # Dependencies
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## Installation & Setup

### Option 1: With Node.js (Recommended)

1. **Open Terminal in Project Folder**
   ```bash
   cd "C:\Users\abasi\OneDrive\Desktop\finance system of mini mart"
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Server**
   ```bash
   npm start
   ```

4. **Open in Browser**
   - Navigate to: `http://localhost:3000`
   - System will be ready to use immediately

### Option 2: Direct Browser (No Server Needed)

1. Simply open `public/index.html` in your browser
2. Data will be saved in browser storage automatically

## Usage Guide

### Dashboard
- View today's sales, revenue, inventory, and low-stock items
- See 7-day sales trends and category distribution
- Monitor top-selling products

### Inventory Management
- **Add Products**: Click "Add Product" button
- **Search**: Use search bar to find by name or SKU
- **Filter**: Filter by category
- **Edit**: Click Edit button on any product
- **Delete**: Click Delete button to remove products
- **Valuation**: See total cost value, sales value, and profit margin

### Point of Sale
- **Add Items**: Type product name/SKU or scan barcode
- **Adjust Quantity**: Use +/- buttons
- **Apply Discount**: Choose percentage or fixed amount
- **Complete Sale**: Click "Complete Sale" button
- **Barcode Scanner**: Plug in USB scanner for automatic detection

### Sales History
- **View All**: See all transactions
- **Filter by Date**: Use date range filter
- **Transaction Details**: Click "View" to see itemized receipt

### Reports
- **Period Selection**: Daily/Weekly/Monthly/All Time
- **Sales Summary**: Total transactions, revenue, averages
- **Top Products**: Best-selling items by volume and revenue
- **Low Stock Alert**: Items below reorder level

### Settings
- **Backup Data**: Download complete backup as JSON
- **Restore Data**: Upload previously backed-up data
- **Database Stats**: View storage usage and record counts
- **System Reset**: Clear all data (cannot be undone)

## Features in Detail

### Barcode Scanner Support
- **USB Barcode Scanners**: Automatically detects and processes scans
- **Manual Entry**: Type SKU or product name directly
- **Auto-suggestion**: Suggestions appear as you type

### Data Persistence
- All data stored in browser's LocalStorage
- Works completely offline
- Data persists across browser sessions
- No internet required

### Inventory Valuation
- **Cost Value**: Total value of inventory at cost price
- **Sales Value**: Total potential sales value
- **Profit Margin**: Expected profit percentage
- **Stock Levels**: Real-time stock tracking
- **Low Stock Alerts**: Visual warnings for items below reorder level

### Reports & Analytics
- **Sales Trends**: 7-day sales chart
- **Category Distribution**: Stock distribution by category
- **Hourly Analysis**: Sales by hour of day
- **Top Sellers**: Best-selling items
- **Low Stock**: Items needing reorder

## Pre-loaded Sample Data

The system comes with 15 sample products:
- Beverages (Coca Cola, Sprite, Orange Juice, Coffee)
- Snacks (Chips, Doritos, Snickers, Cookies)
- Toiletries (Toothpaste, Soap, Shampoo)
- Dairy (Milk, Yogurt, Cheese)
- Bakery (Bread)

Delete and add your own products to customize for your store.

## Data Storage

### LocalStorage Structure
```javascript
{
  products: Array of product objects
  transactions: Array of transaction objects
  nextTransactionId: Current transaction ID counter
  lastBackup: Last backup timestamp
}
```

### Example Product
```javascript
{
  id: 1,
  name: "Coca Cola 500ml",
  barcode: "SKU001",
  category: "Beverages",
  cost: 0.50,
  selling: 1.50,
  stock: 50,
  reorder: 10
}
```

### Example Transaction
```javascript
{
  id: 1,
  items: [
    { id: 1, name: "Coca Cola 500ml", price: 1.50, quantity: 2 }
  ],
  subtotal: 3.00,
  discount: 0.30,
  discountType: "percentage",
  discountAmount: 10,
  finalAmount: 2.70,
  timestamp: "2024-01-15T14:30:00.000Z"
}
```

## Browser Compatibility

✅ Chrome (recommended)
✅ Firefox
✅ Safari
✅ Edge
✅ Mobile browsers

## Performance

- **Load Time**: < 1 second
- **Storage Limit**: ~5MB (LocalStorage limit)
- **Capacity**: Can handle 1000+ products and 10000+ transactions
- **Offline**: Fully functional offline

## Keyboard Shortcuts

- **Barcode Scanner**: Start typing to scan
- **Enter Key**: Process barcode/search in POS
- **Escape**: Close modals

## Troubleshooting

### Clear All Data
If you want to start fresh:
1. Go to Settings → System Reset
2. Confirm the action

Or manually:
```javascript
localStorage.clear();
location.reload();
```

### Export Data for Backup
```javascript
// In browser console
copy(JSON.stringify(localStorage))
```

### Check Storage Size
```javascript
// In browser console
JSON.stringify(localStorage).length / 1024 // Size in KB
```

## License

MIT License - Feel free to use and modify

## Support

For issues or feature requests, check the code comments for detailed explanations of each module.

## Future Enhancements

- Backend database (Firebase, MongoDB)
- Multi-user support with authentication
- Receipt printing
- Email delivery
- Advanced reporting (PDF export)
- Customer management
- Loyalty program
- Supplier management
- Tax calculation

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Made with ❤️ for mini-mart owners**
