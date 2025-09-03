import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <h1>Groceries Delivered in 90 Minute</h1>
      <p>
        Get your healthy foods & snacks delivered at your doorsteps all day everyday
      </p>
      <div className="search-bar">
        <input type="text" placeholder="Search your products from here" />
        <button>Search</button>
      </div>
    </section>
  );
};

export default Hero;
