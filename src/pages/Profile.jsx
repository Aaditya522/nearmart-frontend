import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/common/NavBar/NavBar";
import Footer from "../components/common/Footer/Footer";
import API_URL from "../config/api";
import "../styles/Profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const [editAddress, setEditAddress] = useState(false);
  const [saving, setSaving] = useState(false);
  const [addressForm, setAddressForm] = useState({
    at: "",
    city: "",
    pincode: "",
  });

  useEffect(() => {
    fetch(`${API_URL}/userDetails`, {
      credentials: "include",
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          setMessageType("error");
          setMessage(data.message || "Unable to load profile");
          return;
        }
        setUserData(data);
        setAddressForm({
          at: data.address?.at || "",
          city: data.address?.city || "",
          pincode: data.address?.pincode || "",
        });
      })
      .catch(() => {
        setMessageType("error");
        setMessage("Unable to fetch profile details");
      })
      .finally(() => setLoading(false));
  }, []);

  const updateAddress = async (e) => {
    e.preventDefault();
    if (!addressForm.at.trim() || !addressForm.city.trim() || !addressForm.pincode.trim()) {
      setMessageType("error");
      setMessage("All address fields are required.");
      return;
    }

    setSaving(true);
    setMessage("");
    try {
      const res = await fetch(`${API_URL}/user/updateAddress`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addressForm),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessageType("error");
        setMessage(data.message || "Failed to update address");
        return;
      }

      setUserData((prev) => ({
        ...prev,
        address: data.address,
      }));
      setEditAddress(false);
      setMessageType("success");
      setMessage("Delivery address updated. Nearby stores and products will match your new pincode.");
    } catch {
      setMessageType("error");
      setMessage("Unable to update address");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    const res = await fetch(`${API_URL}/logout`, {
      method: "POST",
      credentials: "include",
    });
    if (res.ok) navigate("/login");
  };

  const initial = userData?.name ? userData.name.charAt(0) : "U";

  return (
    <div className="nm-page-shell">
      <NavBar />

      <main className="nm-profile-page">
        {loading && (
          <div className="nm-empty-state">
            <h3>Loading your profile...</h3>
          </div>
        )}

        {!loading && message && (
          <div className={`nm-toast-banner ${messageType}`}>
            <span>{message}</span>
            <button
              className="nm-drawer-close"
              onClick={() => setMessage("")}
              aria-label="Dismiss"
            >
              ×
            </button>
          </div>
        )}

        {!loading && userData && (
          <>
            <section className="nm-profile-hero">
              <div className="nm-profile-identity">
                <div className="nm-profile-avatar">
                  {userData.shopImage ? (
                    <img
                      src={`${API_URL}/uploads/${userData.shopImage}`}
                      alt={userData.shopName || userData.name}
                    />
                  ) : (
                    initial
                  )}
                </div>
                <div>
                  <h1>{userData.name}</h1>
                  <p>{userData.email}</p>
                  <span className="nm-profile-badge">
                    {userData.role === "user" ? "Customer Account" : `${userData.role} Account`}
                  </span>
                </div>
              </div>

              <div className="nm-profile-hero-actions">
                <button className="nm-profile-hero-btn" onClick={() => navigate("/home")}>
                  Browse Store
                </button>
                <button className="nm-profile-hero-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </section>

            <div className="nm-profile-grid">
              <section className="nm-profile-card">
                <div className="nm-profile-card-header">
                  <h2>Account Details</h2>
                </div>

                <div className="nm-field-row">
                  <span className="nm-field-label">Full Name</span>
                  <div className="nm-field-value">{userData.name}</div>
                </div>
                <div className="nm-field-row">
                  <span className="nm-field-label">Email Address</span>
                  <div className="nm-field-value">{userData.email}</div>
                </div>
                <div className="nm-field-row">
                  <span className="nm-field-label">Phone Number</span>
                  <div className="nm-field-value">{userData.phone || "Not set"}</div>
                </div>

                {userData.role === "retailer" && (
                  <>
                    <div className="nm-field-row">
                      <span className="nm-field-label">Shop Name</span>
                      <div className="nm-field-value">{userData.shopName}</div>
                    </div>
                    <div className="nm-field-row">
                      <span className="nm-field-label">Category</span>
                      <div className="nm-field-value">{userData.productType}</div>
                    </div>
                    {Array.isArray(userData.serviceablePincodes) &&
                      userData.serviceablePincodes.length > 0 && (
                        <div className="nm-field-row">
                          <span className="nm-field-label">Serviceable Pincodes</span>
                          <div className="nm-pin-chips">
                            {userData.serviceablePincodes.map((pin) => (
                              <span key={pin} className="nm-pin-chip">
                                {pin}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                  </>
                )}
              </section>

              <section className="nm-profile-card">
                <div className="nm-profile-card-header">
                  <h2>{userData.role === "retailer" ? "Shop Address" : "Delivery Address"}</h2>
                  {!editAddress && (
                    <button
                      className="nm-btn-secondary"
                      onClick={() => setEditAddress(true)}
                    >
                      Edit
                    </button>
                  )}
                </div>

                {!editAddress ? (
                  <>
                    <div className="nm-field-row">
                      <span className="nm-field-label">Street / Area</span>
                      <div className="nm-field-value">{userData.address?.at || "—"}</div>
                    </div>
                    <div className="nm-field-row">
                      <span className="nm-field-label">City</span>
                      <div className="nm-field-value">{userData.address?.city || "—"}</div>
                    </div>
                    <div className="nm-field-row">
                      <span className="nm-field-label">Pincode</span>
                      <div className="nm-field-value">
                        <span className="nm-pin-chip">{userData.address?.pincode || "—"}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <form className="nm-address-form" onSubmit={updateAddress}>
                    <input
                      type="text"
                      placeholder="Street / Area"
                      value={addressForm.at}
                      onChange={(e) =>
                        setAddressForm({ ...addressForm, at: e.target.value })
                      }
                      required
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={addressForm.city}
                      onChange={(e) =>
                        setAddressForm({ ...addressForm, city: e.target.value })
                      }
                      required
                    />
                    <input
                      type="text"
                      placeholder="Pincode"
                      value={addressForm.pincode}
                      onChange={(e) =>
                        setAddressForm({ ...addressForm, pincode: e.target.value })
                      }
                      required
                    />
                    <div className="nm-drawer-actions">
                      <button type="submit" className="nm-btn-primary" disabled={saving}>
                        {saving ? "Saving..." : "Save Address"}
                      </button>
                      <button
                        type="button"
                        className="nm-btn-secondary"
                        onClick={() => setEditAddress(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </section>

              {userData.role === "user" && (
                <div className="nm-quick-links">
                  <button
                    className="nm-quick-link-card"
                    onClick={() => navigate("/cart")}
                  >
                    <div className="nm-quick-icon">🛒</div>
                    <div>
                      <strong>Your Cart</strong>
                      <span>Review items & checkout</span>
                    </div>
                  </button>

                  <button
                    className="nm-quick-link-card"
                    onClick={() => navigate("/myOrders")}
                  >
                    <div className="nm-quick-icon">📦</div>
                    <div>
                      <strong>Order History</strong>
                      <span>Track placed & confirmed orders</span>
                    </div>
                  </button>

                  <button
                    className="nm-quick-link-card"
                    onClick={() => navigate("/home")}
                  >
                    <div className="nm-quick-icon">🏪</div>
                    <div>
                      <strong>Nearby Shops</strong>
                      <span>Explore retailers in {userData.address?.pincode}</span>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
