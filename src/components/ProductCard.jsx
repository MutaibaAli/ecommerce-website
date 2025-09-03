import React, { useContext } from "react";
import { CartContext } from "../context/CartContext"; // Import cart context
import "./ProductCard.css"; // Import CSS for styling

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext); // Get addToCart function

  return (
    <div className="product-card">
      {/* Display the first image */}
      <img src={product.images[0]} alt={product.name} className="product-image" />

      <h3>{product.name}</h3>
      <p>{product.description}</p> {/* Display product description */}
      <p><strong>${product.price.toFixed(2)}</strong></p> {/* Format price */}

      {/* Add to Cart Button */}
      <button onClick={() => addToCart(product)}>🛒 Add to Cart</button>
    </div>
  );
};

export default ProductCard;
