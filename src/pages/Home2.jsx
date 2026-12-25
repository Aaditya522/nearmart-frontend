import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import NavBar from "../components/common/NavBar/NavBar.jsx";
import Footer from "../components/common/Footer/Footer.jsx";
import FilteredProducts from "../components/Customer/FilteredProducts";
import NearbyRetailers from "../components/Customer/NearbyRetailers";
import API_URL from "../config/api";
import "../styles/Home.css";

const Home2 = () => {
  const navigate = useNavigate();
  const [retailer, setRetailer] = useState(null);
  const { retailerId } = useParams();

  useEffect(() => {
    const retailerDetails = async () => {
      try {
        const res = await fetch(`${API_URL}/retailerDetails/${retailerId}`, {
          credentials: "include",
        });

        const data = await res.json();
        if (!res.ok) {
          setRetailer(null);
          return;
        }
        setRetailer(data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    if (retailerId) {
      retailerDetails();
    }
  }, [retailerId]);

  return (
    <div className="nm-page-shell">
      <NavBar />

      <main className="nm-container">
        <button
          className="nm-btn-secondary nm-shop-back-btn"
          onClick={() => navigate("/home")}
        >
          ← Back to Marketplace
        </button>

        {retailer ? (
          <section className="nm-shop-banner">
            <div className="nm-shop-banner-img">
              <img
                src={`${API_URL}/uploads/${retailer.shopImage}`}
                alt={retailer.shopName}
              />
            </div>

            <div className="nm-shop-banner-info">
              <span className="nm-shop-category-tag">{retailer.productType}</span>
              <h1>{retailer.shopName}</h1>
              <p>
                📍 {retailer.address?.at}, {retailer.address?.city} —{" "}
                {retailer.address?.pincode}
              </p>
            </div>
          </section>
        ) : (
          <div className="nm-empty-state" style={{ marginBottom: 20 }}>
            <h3>Loading shop details...</h3>
          </div>
        )}

        <div className="nm-section-header">
          <div>
            <h2>Shop Products</h2>
            <p>Browse and add items from this retailer</p>
          </div>
        </div>
        <FilteredProducts retailerId={retailerId} />

        <div style={{ marginTop: 32 }}>
          <NearbyRetailers />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home2;
