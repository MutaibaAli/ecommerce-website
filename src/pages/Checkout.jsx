import React, { useState, useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext); // Get cart items and clearCart function
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  // Debugging: Log cart data
  useEffect(() => {
    console.log("Cart Data:", cart);
  }, [cart]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Ensure total price calculation works correctly
  const totalPrice = cart.length > 0
    ? cart.reduce((total, item) => total + (item.price || 0) * (item.quantity || 1), 0).toFixed(2)
    : "0.00";

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert(`Order Submitted!\nName: ${formData.name}\nEmail: ${formData.email}`);
    clearCart(); // Clear cart after order submission
  };

  return (
    <div className="checkout-container">
      <div className="checkout-card">
        <h1>🛍️ Checkout</h1>
        <p>Enter your details to complete the purchase.</p>

        {/* Order Summary - Dynamic List */}
        <div className="order-summary">
          <h3>🛒 Your Order</h3>
          {cart.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            <ul>
              {cart.map((item) => (
                <li key={item.id}>
                  <img src={item.images ? item.images[0] : ""} alt={item.name} className="checkout-image" />
                  ✅ {item.name} - ${item.price ? item.price.toFixed(2) : "0.00"} (x{item.quantity || 1})
                </li>
              ))}
            </ul>
          )}
          <h3>Total: <strong>${totalPrice}</strong></h3>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleSubmit} className="checkout-form">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <button type="submit">🛒 Submit Order</button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
