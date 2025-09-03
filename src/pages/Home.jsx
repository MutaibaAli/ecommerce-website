import React from "react";
import { Link } from "react-router-dom";
import homeImage from "../assets/home.avif"; // Importing the image
import "../index.css";  

const Home = () => {
  return (
    <div
      className="home-container"
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        backgroundImage: `url(${homeImage})`, // Applying image here
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        position: "relative",
      }}
    >
      <div className="overlay">
        <h1>Welcome to Our Store</h1>
        <p>Find the best products at the best prices.</p>
        <Link to="/products">
          <button className="shop-btn">Shop Now</button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
