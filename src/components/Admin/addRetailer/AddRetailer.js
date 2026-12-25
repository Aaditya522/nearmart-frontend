import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../../common/NavBar/NavBar";
import API_URL from "../../../config/api";

const AddRetailer = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    name: "",
    pass: "",
    role: "retailer",
    shopName: "",
    address: "",
    city: "",
    pincode: "",
    phone: "",
    productType: "",
    shopImage: "",
    serviceablePincodes: [],
  });

  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleServiceableChange = (e) => {
    const pins = e.target.value
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    setFormData({ ...formData, serviceablePincodes: pins });
  };

  const handleImageChange = (e) => {
    setFormData({ ...formData, shopImage: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const form = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key === "serviceablePincodes") {
          form.append(key, JSON.stringify(formData[key]));
        } else {
          form.append(key, formData[key]);
        }
      });

      const res = await fetch(`${API_URL}/signup`, {
        method: "POST",
        credentials: "include",
        body: form,
      });

      const text = await res.text();
      setMessage(text);

      if (text === "Signup successful") {
        navigate("/adminDashboard");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error submitting form");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <NavBar />

      <main className="container py-4" style={{ maxWidth: 780 }}>
        <button
          className="nm-btn-secondary mb-3"
          onClick={() => navigate("/adminDashboard")}
        >
          ← Back to Admin Dashboard
        </button>

        <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
          <h1 className="h4 fw-bold text-dark mb-1">Add Retailer Account</h1>
          <p className="text-secondary small mb-4">
            Register a new retailer store with serviceable pincodes and shop image.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label small fw-semibold text-secondary">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-semibold text-secondary">Owner Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-semibold text-secondary">Password</label>
                <input
                  type="password"
                  name="pass"
                  className="form-control"
                  value={formData.pass}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-semibold text-secondary">Phone</label>
                <input
                  type="text"
                  name="phone"
                  className="form-control"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-semibold text-secondary">Shop Name</label>
                <input
                  type="text"
                  name="shopName"
                  className="form-control"
                  value={formData.shopName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-semibold text-secondary">
                  Product Category
                </label>
                <input
                  type="text"
                  name="productType"
                  className="form-control"
                  value={formData.productType}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <label className="form-label small fw-semibold text-secondary">
                  Street Address
                </label>
                <input
                  type="text"
                  name="address"
                  className="form-control"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-semibold text-secondary">City</label>
                <input
                  type="text"
                  name="city"
                  className="form-control"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-semibold text-secondary">
                  Shop Pincode
                </label>
                <input
                  type="text"
                  name="pincode"
                  className="form-control"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <label className="form-label small fw-semibold text-secondary">
                  Serviceable Pincodes (comma separated, 2–6 excluding shop pincode)
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="160036,160047,160059"
                  onChange={handleServiceableChange}
                  required
                />
              </div>

              <div className="col-12">
                <label className="form-label small fw-semibold text-secondary">
                  Shop Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={handleImageChange}
                  required
                />
              </div>

              <div className="col-12 pt-2">
                <button
                  type="submit"
                  className="nm-btn-primary px-4 py-2"
                  disabled={submitting}
                >
                  {submitting ? "Creating Account..." : "Add Account"}
                </button>
              </div>
            </div>
          </form>

          {message && (
            <div className="alert alert-info mt-3 mb-0 small fw-semibold rounded-3">
              {message}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AddRetailer;
