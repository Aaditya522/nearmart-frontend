import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/common/NavBar/NavBar.jsx";
import Footer from "../components/common/Footer/Footer.jsx";
import Products from "../components/Customer/Products.jsx";
import NearbyRetailers from "../components/Customer/NearbyRetailers.jsx";
import API_URL from "../config/api";
import "../styles/Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/userDetails`, {
      credentials: "include",
    })
      .then(async (res) => {
        if (!res.ok) {
          setIsGuest(true);
          return;
        }
        const data = await res.json();
        setUser(data);
        setIsGuest(false);
      })
      .catch(() => {
        setIsGuest(true);
      });
  }, []);

  const firstName = user?.name ? user.name.split(" ")[0] : null;

  return (
    <div className="nm-page-shell">
      <NavBar />

      <main className="nm-container">
        <section className="nm-home-hero">
          <div className="nm-home-hero-text">
            <div className="nm-location-pill">
              <span>📍</span>
              <span>
                {user?.address?.pincode
                  ? `Delivering to ${user.address.city || "your area"} — ${user.address.pincode}`
                  : "Local shops near your pincode"}
              </span>
            </div>

            <h1>
              {firstName
                ? `Welcome back, ${firstName}!`
                : "Smart Shopping from Local Retailers"}
            </h1>
            <p>
              Discover trusted neighborhood stores, compare products instantly,
              and order directly from retailers serving your pincode.
            </p>

            <div className="nm-home-hero-actions">
              {isGuest ? (
                <>
                  <button
                    className="nm-hero-btn-light"
                    onClick={() => navigate("/login")}
                  >
                    Sign In to Shop
                  </button>
                  <button
                    className="nm-hero-btn-ghost"
                    onClick={() => navigate("/signup")}
                  >
                    Create Account
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="nm-hero-btn-light"
                    onClick={() =>
                      document
                        .getElementById("nm-products-section")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Explore Products
                  </button>
                  <button
                    className="nm-hero-btn-ghost"
                    onClick={() => navigate("/profile")}
                  >
                    Change Pincode
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="nm-home-hero-stats">
            <div className="nm-hero-stat">
              <strong>Local</strong>
              <span>Verified Stores</span>
            </div>
            <div className="nm-hero-stat">
              <strong>Fast</strong>
              <span>Neighborhood Picks</span>
            </div>
          </div>
        </section>

        {isGuest && (
          <div className="nm-toast-banner info">
            <span>
              Sign in with your account to view stores and products delivering to your pincode.
            </span>
            <button className="nm-btn-primary" onClick={() => navigate("/login")}>
              Sign In
            </button>
          </div>
        )}

        <NearbyRetailers />

        <section id="nm-products-section">
          <div className="nm-section-header">
            <div>
              <h2>Recommended Products</h2>
              <p>Fresh picks from approved retailers near you</p>
            </div>
          </div>
          <Products />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
