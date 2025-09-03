import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Offers from "../components/Offers";
import ProductGrid from "../components/ProductGrid";
import CartPopup from "../components/CartPopup";
import "./HomePage.css";

const HomePage = ({ cart, setCart }) => {
  const [cartOpen, setCartOpen] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <div>
      <Navbar />
      <Hero />
      <Offers />
      <ProductGrid cart={cart} setCart={setCart} />

      <div className="floating-cart" onClick={() => setCartOpen(!cartOpen)}>
        🛒 {cart.length} | ₹{total}
      </div>

      {cartOpen && (
        <CartPopup cart={cart} setCart={setCart} onCheckout={() => {}} />
      )}
    </div>
  );
};

export default HomePage;