import React from "react";
import "./CheckoutPage.css";

const CheckoutPage = ({ cart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="checkout-list">
            {cart.map((item, index) => (
              <div key={index} className="checkout-item">
                <img
                  src={item.thumbnail || "https://via.placeholder.com/80"}
                  alt={item.title}
                  className="checkout-img"
                />
                <div className="checkout-details">
                  <h3>{item.title}</h3>
                  <p>₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="checkout-total">Total: ₹{total}</h2>
          <button className="place-order-btn">Place Order</button>
        </>
      )}
    </div>
  );
};

export default CheckoutPage;
