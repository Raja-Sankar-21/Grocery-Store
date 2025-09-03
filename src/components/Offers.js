import React from "react";
import "./Offers.css";

const Offers = () => {
  return (
    <section className="offers">
      <div className="offer-card blue">
        <h3>Express Delivery</h3>
        <p>With selected items</p>
        <button>Save Now</button>
      </div>
      <div className="offer-card green">
        <h3>Cash On Delivery</h3>
        <p>With selected items</p>
        <button>Save Now</button>
      </div>
      <div className="offer-card pink">
        <h3>Gift Voucher</h3>
        <p>With personal care items</p>
        <button>Shop Coupon</button>
      </div>
    </section>
  );
};

export default Offers;
