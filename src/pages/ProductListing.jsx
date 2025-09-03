import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

const ProductListing = () => {
  return (
    <div className="product-container">
      <h1>🛍️ All Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const [index, setIndex] = useState(0);

  const nextImage = () => {
    setIndex((prevIndex) => (prevIndex + 1) % product.images.length);
  };

  return (
    <div className="product-card">
      <img
        src={product.images[index]}
        alt={product.name}
        className="product-image"
      />

      {/* Button to switch images */}
      {product.images.length > 1 && (
        <button onClick={nextImage} className="next-image-btn">🔄 Next</button>
      )}

      <h2>{product.name}</h2>
      <p>${product.price}</p>

      {/* ✅ Always show product description */}
      <p className="product-description">{product.description}</p>

      <button onClick={() => addToCart(product)}>🛒 Add to Cart</button>
    </div>
  );
};

export default ProductListing;
