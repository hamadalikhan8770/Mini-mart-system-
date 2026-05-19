# Quick Start Guide

Get your Mini-Mart System running in 5 minutes!

## Step 1: Install Node.js (One-time only)

If you don't have Node.js:
1. Download from https://nodejs.org/
2. Install the LTS version
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

## Step 2: Open Terminal

1. Press `Win + R`
2. Type `cmd` and press Enter
3. Paste this and press Enter:
   ```bash
   cd "C:\Users\abasi\OneDrive\Desktop\finance system of mini mart"
   ```

## Step 3: Install Dependencies

```bash
npm install
```

This takes 1-2 minutes, download packages from internet.

## Step 4: Start Server

```bash
npm start
```

You'll see:
```
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║          🏪 Mini-Mart Management System Started 🏪            ║
║                                                                ║
║  Local Server: http://localhost:3000                          ║
║                                                                ║
║  → Open http://localhost:3000 in your browser                 ║
║  → Press Ctrl+C to stop the server                            ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
```

## Step 5: Open in Browser

Click or paste in your browser:
```
http://localhost:3000
```

**Done!** System is ready to use! 🎉

---

## Opening in VS Code

1. Open VS Code
2. File → Open Folder
3. Select: `C:\Users\abasi\OneDrive\Desktop\finance system of mini mart`
4. Open Terminal (Ctrl + `)
5. Run: `npm start`
6. Open: `http://localhost:3000`

---

## File Structure in VS Code

```
📁 finance system of mini mart/
├── 📄 package.json          ← Dependencies list
├── 📄 server.js             ← Server configuration
├── 📄 config.json           ← App settings
├── 📄 README.md             ← Full documentation
├── 📄 .gitignore            ← Git configuration
├── 📁 public/
│   ├── 📄 index.html        ← Main page
│   ├── 📁 css/
│   │   └── 📄 style.css     ← All styles
│   └── 📁 js/
│       ├── 📄 app.js        ← Main logic
│       └── 📁 modules/
│           ├── 📄 utils.js
│           ├── 📄 products.js
│           ├── 📄 transactions.js
│           └── 📄 charts.js
└── 📁 node_modules/         ← Auto-created packages
```

---

## First Time Usage

### 1. Add Products
- Go to **Inventory**
- Click **Add Product**
- Fill in the form:
  - Name: e.g., "Coca Cola 500ml"
  - SKU: e.g., "SKU001"
  - Category: e.g., "Beverages"
  - Cost Price: What you paid
  - Selling Price: What customers pay
  - Stock: How many you have
  - Reorder Level: When to reorder
- Click **Save Product**

### 2. Make a Sale
- Go to **POS**
- Type product name or scan barcode
- Click product in suggestions OR scan
- Click product to add to cart
- Adjust quantity with +/- buttons
- Add discount if needed
- Click **Complete Sale**

### 3. View Reports
- Go to **Reports**
- Select time period
- Click **Generate**
- See sales trends and top products

### 4. Check Inventory
- Go to **Inventory**
- See all products with stock levels
- Yellow badge = Low stock (below reorder level)
- Check valuation report for total inventory value

---

## Common Tasks

### Connect USB Barcode Scanner
1. Plug in USB barcode scanner
2. Go to POS section
3. Click in the barcode input field
4. Scan a barcode - it will appear automatically
5. Press Enter to add item

### Backup Your Data
1. Go to **Settings**
2. Click **Backup Data**
3. File downloads to your Downloads folder
4. Keep it safe!

### Restore from Backup
1. Go to **Settings**
2. Click **Restore Data**
3. Select your backup JSON file
4. Data restored, page reloads

### Reset Everything
1. Go to **Settings**
2. Click **Reset System**
3. Confirm twice (cannot undo!)
4. All data deleted, system reset

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# Stop other app using it or use different port
set PORT=3001
npm start
```

### npm install failed
- Make sure Node.js is installed
- Run as Administrator
- Delete node_modules folder and try again

### Website won't load
- Check that `npm start` is running
- Try opening http://localhost:3000 again
- Check browser console (F12) for errors

### Data lost
- Check backups in Downloads folder
- Use Restore Data feature if available
- Or re-enter data (sample products are reset)

---

## Features Checklist

- ✅ Dashboard with KPIs
- ✅ Inventory management
- ✅ POS with barcode scanner
- ✅ Sales history
- ✅ Reports & analytics
- ✅ Backup & restore
- ✅ Mobile responsive
- ✅ Offline capable
- ✅ Charts & graphs
- ✅ Data persistence

---

## Tips & Tricks

1. **Keyboard Shortcut**: Start typing in POS to search products
2. **Quick Add**: Click product suggestions instead of typing full name
3. **Bulk Discount**: Apply percentage or fixed amount discounts
4. **Export Data**: Regular backups save your business data
5. **Mobile**: Works great on phone/tablet, even offline
6. **No Setup**: Pre-loaded with 15 sample products, delete as needed

---

## Next Steps

1. Read the full **README.md** for detailed documentation
2. Explore all menu sections
3. Customize products for your business
4. Set up backup routine
5. Test on mobile devices
6. Train staff on POS

---

## Need Help?

- Check README.md for full documentation
- Look at comments in code files
- Test with sample data first
- Use browser developer tools (F12) to debug

---

**You're all set! Start selling! 🚀**
