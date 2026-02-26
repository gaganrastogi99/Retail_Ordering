import React, { useState } from 'react';
import Menu from './components/Menu';
import Cart from './components/Cart';

export default function App() {
  const [cart, setCart] = useState([]);
  const menu = [
    { id: 1, name: 'Margherita Pizza', price: 8.99 },
    { id: 2, name: 'Pepperoni Pizza', price: 10.99 },
    { id: 3, name: 'Garlic Bread', price: 4.99 },
    { id: 4, name: 'Cold Drink', price: 2.49 },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>Retail Ordering Website</h1>
      <Menu menu={menu} addToCart={(i) => setCart([...cart, i])} />
      <Cart cart={cart} />
    </div>
  );
}