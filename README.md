# Simple React Project — Convenience Store (Beginner Friendly)

This is a **beginner-friendly** React project that manages a small **convenience store**:
- View **Store Info** (name, address, hours)
- Manage **Inventory** (add/edit/delete items)
- **Search & Filter** items by name/category
- Add to **Cart** and **Checkout**
- Data persists with **localStorage** (no backend needed)

## Prerequisites
- Node.js 18+
- npm

## 1) Create a new React app (Vite)
```bash
npm create vite@latest convenience-store -- --template react
cd convenience-store
npm install
```

## 2) Replace the default `src` with the files from this folder
Copy everything from this ZIP's `src/` into your project's `src/` (replace existing files).

## 3) Run the app
```bash
npm run dev
```
Open the URL printed in your terminal.

## 4) Project structure (this src pack)
```
src/
  App.jsx
  main.jsx
  storeData.js
  styles.css
  hooks/
    useLocalStorage.js
  components/
    StoreInfo.jsx
    InventoryForm.jsx
    InventoryList.jsx
    Cart.jsx
    SearchBar.jsx
    CategoryFilter.jsx
```

## 5) What to try next
- Add sorting (price, stock)
- Disable "Add to Cart" when stock is 0
- Connect to a real API later (e.g., Express/Flask) and swap localStorage for fetch()
- Add authentication and role-based editing

Happy hacking!
