import React, { useEffect, useState } from "react";
import "./ProductGrid.css";

const ProductGrid = ({ cart, setCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products/category/groceries");
        const data = await res.json();
        setProducts(data.products || []);
      } catch (err) {
        console.error("Failed fetching groceries:", err);
      }
    };
    fetchProducts();
  }, []);

  const addToCart = (item) => {
    setCart([...cart, { title: item.title, price: item.price }]);
  };

  return (
    <div className="product-grid">
      {products.length === 0 ? (
        <p>Loading groceries...</p>
      ) : (
        products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.thumbnail} alt={item.title} />
            <h3>{item.title}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))
      )}
    </div>
  );
};

export default ProductGrid;
