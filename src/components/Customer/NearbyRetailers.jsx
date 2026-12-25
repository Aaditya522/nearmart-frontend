import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../../config/api";
import "./NearbyRetailers.css";

const NearbyRetailers = () => {
  const [retailers, setRetailers] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadRetailers = async () => {
      try {
        const res = await fetch(`${API_URL}/nearbyretailers`, {
          credentials: "include",
        });

        const data = await res.json();
        if (!Array.isArray(data)) {
          setRetailers([]);
          return;
        }
        setRetailers(data);
      } catch (err) {
        console.error("Failed to fetch Retailers", err);
      }
    };

    loadRetailers();
  }, []);

  const filteredRetailers = retailers.filter((r) =>
    r.shopName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="nm-retailers-section">
      <div className="nm-retailers-header">
        <div>
          <h2>Nearby Retailers</h2>
          <p>
            {retailers.length > 0
              ? `${retailers.length} approved store${retailers.length > 1 ? "s" : ""} serving your pincode`
              : "Explore local shops around you"}
          </p>
        </div>

        <input
          type="text"
          placeholder="Search shops by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="nm-retailer-search"
        />
      </div>

      {filteredRetailers.length === 0 ? (
        <div className="nm-empty-state">
          <h3>No retailers found</h3>
          <p>Try a different shop name or update your delivery pincode in Profile.</p>
        </div>
      ) : (
        <div className="nm-retailers-grid">
          {filteredRetailers.map((r) => (
            <div
              className="nm-retailer-tile"
              key={r._id}
              onClick={() => navigate(`/home2/${r._id}`)}
            >
              <div className="nm-retailer-tile-img">
                <img
                  src={`${API_URL}/uploads/${r.shopImage}`}
                  alt={r.shopName}
                />
              </div>
              <div className="nm-retailer-tile-name">{r.shopName}</div>
              <span className="nm-retailer-tile-cat">
                {r.productType || "Local Store"}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default NearbyRetailers;
