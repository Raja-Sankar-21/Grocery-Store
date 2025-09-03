import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">PickBazar</div>
      <select className="category">
        <option>Grocery</option>
        <option>Snacks</option>
        <option>Drinks</option>
      </select>
      <div className="nav-links">
        <a href="#">Shops</a>
        <a href="#">Offers</a>
        <a href="#">Contact</a>
        <a href="#">Pages</a>
      </div>
      <div className="nav-buttons">
        <button className="btn">Join</button>
        <button className="btn seller">Become a Seller</button>
      </div>
    </nav>
  );
};

export default Navbar;
