import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AddNewProduct from "../components/Retailer/AddNewProduct/AddNewProduct.jsx";
import RetailerProducts from "../components/Retailer/RetailerProducts/RetailerProducts.jsx";
import RetailerOrders from "../components/Retailer/RetailerOrders/RetailerOrders.jsx";
import API_URL from "../config/api";
import "../styles/RetailerDashboard.css";
import "../styles/Sidebar.css";

const RetailerDashboard = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState(null);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("orders");
  const [authStatus, setAuthStatus] = useState("login");

  useEffect(() => {
    fetch(`${API_URL}/me`, {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.message === "Not logged in") {
          setAuthStatus("login");
        } else if (data.message === "User authenticated successfully") {
          setAuthStatus("logout");
        }
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    if (activeTab !== "profile") return;

    setLoading(true);
    fetch(`${API_URL}/userDetails`, {
      credentials: "include",
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          setMessage(data.message || "Not logged in");
          setUserData(null);
        } else {
          setUserData(data);
          setMessage("");
        }
      })
      .catch(() => {
        setMessage("Unable to fetch user details");
        setUserData(null);
      })
      .finally(() => setLoading(false));
  }, [activeTab]);

  const handleAuth = async () => {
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
        navigate("/login");
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data.message || "Logout failed");
      }
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <div className="nm-retailer-layout">
      <aside className="retailer-sidebar">
        <div className="retailer-sidebar-logo">
          <img src="/nearmart_logo.png" alt="NearMART" className="retailer-logo-icon" />
          <span className="retailer-sidebar-badge">Seller</span>
        </div>

        <nav className="retailer-menu" aria-label="Retailer navigation">
          <button
            className={`retailer-menu-item ${activeTab === "orders" ? "active" : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            <span className="retailer-menu-icon">📦</span>
            <span>Orders</span>
          </button>

          <button
            className={`retailer-menu-item ${activeTab === "products" ? "active" : ""}`}
            onClick={() => setActiveTab("products")}
          >
            <span className="retailer-menu-icon">🛍️</span>
            <span>Products</span>
          </button>

          <button
            className={`retailer-menu-item ${activeTab === "add" ? "active" : ""}`}
            onClick={() => setActiveTab("add")}
          >
            <span className="retailer-menu-icon">➕</span>
            <span>Add Product</span>
          </button>

          <button
            className={`retailer-menu-item ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <span className="retailer-menu-icon">👤</span>
            <span>Profile</span>
          </button>
        </nav>

        <div className="retailer-sidebar-footer">
          <button className="retailer-logout" onClick={handleAuth}>
            {authStatus === "login" ? "Sign In" : "Logout"}
          </button>
        </div>
      </aside>

      <main className="nm-retailer-main">
        {activeTab === "orders" && <RetailerOrders />}
        {activeTab === "products" && <RetailerProducts />}
        {activeTab === "add" && <AddNewProduct />}

        {activeTab === "profile" && (
          <div>
            {loading && (
              <div className="nm-empty-state">
                <h3>Loading profile...</h3>
              </div>
            )}

            {!loading && message && (
              <div className="nm-toast-banner error">{message}</div>
            )}

            {!loading && userData && (
              <section className="nm-retailer-profile-card">
                <div className="nm-retailer-profile-top">
                  <img
                    src={`${API_URL}/uploads/${userData.shopImage}`}
                    alt={userData.shopName || userData.name || "Shop"}
                  />
                  <div>
                    <h2>{userData.shopName || userData.name}</h2>
                    <p>{userData.name} · {userData.productType}</p>
                  </div>
                </div>

                <div className="nm-retailer-detail-grid">
                  <div className="nm-retailer-detail-item">
                    <span>Email</span>
                    <strong>{userData.email}</strong>
                  </div>
                  <div className="nm-retailer-detail-item">
                    <span>Phone</span>
                    <strong>{userData.phone}</strong>
                  </div>
                  <div className="nm-retailer-detail-item">
                    <span>Shop Address</span>
                    <strong>
                      {userData.address?.at}, {userData.address?.city} —{" "}
                      {userData.address?.pincode}
                    </strong>
                  </div>
                  <div className="nm-retailer-detail-item">
                    <span>Category</span>
                    <strong>{userData.productType}</strong>
                  </div>
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default RetailerDashboard;
