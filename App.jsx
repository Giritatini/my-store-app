import { useState } from "react";
import StoreInfo from "./components/StoreInfo";
import InventoryTable from "./components/InventoryTable";
import CartTable from "./components/CartTable";
import './App.css';

function App() {
  const [storeDetails] = useState({
    name: "Giri Mart",
    address: "123 Main St, Dallas, TX",
    phone: "555-123-4567",
    hours: [
      { day: "Mon–Fri", open: "8 AM", close: "9 PM" },
      { day: "Sat", open: "9 AM", close: "6 PM" },
      { day: "Sun", open: "", close: "" },
    ],
  });

  const [inventory, setInventory] = useState([
    { id: 1, name: "Coke", category: "Beverages", price: 1.5, stock: 20 },
    { id: 2, name: "Chips", category: "Snacks", price: 2.0, stock: 15 },
  ]);

  const [cart, setCart] = useState([]);

  const handleAddToCart = (itemId) => {
    const item = inventory.find(i => i.id === itemId);
    if (!item || item.stock === 0) return;

    setInventory(prev =>
      prev.map(i => i.id === itemId ? { ...i, stock: i.stock - 1 } : i)
    );

    const existing = cart.find(c => c.id === itemId);
    if (existing) {
      setCart(prev =>
        prev.map(c => c.id === itemId ? { ...c, quantity: c.quantity + 1 } : c)
      );
    } else {
      setCart(prev => [...prev, { ...item, quantity: 1 }]);
    }
  };

  const handleRemoveFromCart = (itemId) => {
    const itemInCart = cart.find(c => c.id === itemId);
    if (!itemInCart) return;

    setInventory(prev =>
      prev.map(i => i.id === itemId ? { ...i, stock: i.stock + 1 } : i)
    );

    if (itemInCart.quantity === 1) {
      setCart(prev => prev.filter(c => c.id !== itemId));
    } else {
      setCart(prev =>
        prev.map(c => c.id === itemId ? { ...c, quantity: c.quantity - 1 } : c)
      );
    }
  };

  const handleCheckout = () => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    alert(`Thank you for your purchase! Total: $${total.toFixed(2)}`);
    setCart([]);
  };

  return (
    <div className="container">
      <h1>Giri Mart Store</h1>
      <StoreInfo details={storeDetails} />
      <InventoryTable inventory={inventory} onAdd={handleAddToCart} />
      <CartTable cart={cart} onRemove={handleRemoveFromCart} onCheckout={handleCheckout} />
    </div>
  );
}

export default App;
