import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API_URL from "../../../config/api";
import "./NavBar.css";

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [authStatus, setAuthStatus] = useState("login");
  const [role, setRole] = useState(null);

  useEffect(() => {
    let active = true;

    fetch(`${API_URL}/me`, {
      method: "GET",
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        if (data && data.message === "User authenticated successfully") {
          setAuthStatus("logout");
          setRole(data.role);
        } else {
          setAuthStatus("login");
          setRole(null);
        }
      })
      .catch(() => {
        if (active) {
          setAuthStatus("login");
          setRole(null);
        }
      });

    return () => {
      active = false;
    };
  }, [location.pathname]);

  const goHome = () => {
    if (role === "retailer") navigate("/retailerDashboard");
    else if (role === "admin") navigate("/adminDashboard");
    else navigate("/home");
  };

  const handleAuthAction = async () => {
    if (authStatus === "login") {
      navigate("/login");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (res.ok) {
        setAuthStatus("login");
        setRole(null);
        navigate("/login");
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data.message || "Logout failed");
      }
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="nm-navbar">
      <div className="nm-navbar-inner">
        <button className="nm-brand" onClick={goHome} aria-label="NearMART Home">
          <img src="/nearmart_logo.png" alt="NearMART" />
        </button>

        <nav className="nm-nav-links" aria-label="Primary">
          <button
            className={`nm-nav-link ${isActive("/home") ? "active" : ""}`}
            onClick={goHome}
          >
            Home
          </button>

          {(!role || role === "user") && (
            <>
              <button
                className={`nm-nav-link ${isActive("/cart") ? "active" : ""}`}
                onClick={() => navigate("/cart")}
              >
                Cart
              </button>
              <button
                className={`nm-nav-link ${isActive("/myOrders") ? "active" : ""}`}
                onClick={() => navigate("/myOrders")}
              >
                Orders
              </button>
            </>
          )}

          {authStatus === "logout" && (
            <button
              className={`nm-nav-link ${isActive("/profile") ? "active" : ""}`}
              onClick={() => navigate("/profile")}
            >
              Profile
            </button>
          )}
        </nav>

        <div className="nm-nav-actions">
          {role && (
            <span className="nm-role-pill">
              {role === "user" ? "Customer" : role}
            </span>
          )}
          <button
            className={`nm-nav-auth-btn ${authStatus}`}
            onClick={handleAuthAction}
          >
            {authStatus === "login" ? "Sign In" : "Logout"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
