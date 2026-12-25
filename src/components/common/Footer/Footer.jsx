import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="nm-bottom-bar" aria-label="Quick navigation">
      <div className="nm-bottom-bar-inner">
        <button
          className={`nm-bottom-btn ${isActive("/home") ? "active" : ""}`}
          onClick={() => navigate("/home")}
        >
          <span className="nm-bottom-icon">🏠</span>
          <span>Shop</span>
        </button>

        <button
          className={`nm-bottom-btn ${isActive("/cart") ? "active" : ""}`}
          onClick={() => navigate("/cart")}
        >
          <span className="nm-bottom-icon">🛒</span>
          <span>Cart</span>
        </button>

        <button
          className={`nm-bottom-btn ${isActive("/myOrders") ? "active" : ""}`}
          onClick={() => navigate("/myOrders")}
        >
          <span className="nm-bottom-icon">📦</span>
          <span>Orders</span>
        </button>

        <button
          className={`nm-bottom-btn ${isActive("/profile") ? "active" : ""}`}
          onClick={() => navigate("/profile")}
        >
          <span className="nm-bottom-icon">👤</span>
          <span>Profile</span>
        </button>
      </div>
    </nav>
  );
};

export default Footer;
