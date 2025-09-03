import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom"; // Import for navigation

const CartPage = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="cart-container">
      <h1>🛒 Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.images[0]} alt={item.name} className="cart-image" />
              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>Price: ${item.price.toFixed(2)}</p>
                <p>Quantity: {item.quantity}</p>

                {/* ✅ Remove item properly */}
                <button onClick={() => removeFromCart(item.id)}>❌ Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Proceed to Checkout Button */}
      {cart.length > 0 && (
        <button className="checkout-btn" onClick={() => navigate("/checkout")}>
          ✅ Proceed to Checkout
        </button>
      )}
    </div>
  );
};

export default CartPage;
