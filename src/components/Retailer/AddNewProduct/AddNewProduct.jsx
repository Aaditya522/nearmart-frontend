import { useState } from "react";
import API_URL from "../../../config/api";

const AddNewProduct = () => {
  const [formData, setFormData] = useState({
    productName: "",
    price: "",
    category: "",
    imageUrl: "",
    description: "",
    quantity: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const { productName, price, category, imageUrl, description, quantity } =
      formData;

    if (
      !productName ||
      price === "" ||
      !category ||
      !imageUrl ||
      !description ||
      quantity === ""
    ) {
      setError("All fields are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/addNewProduct`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          productName,
          price: Number(price),
          category,
          imageUrl,
          description,
          quantity: Number(quantity),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to add product");
      }

      setMessage("Product added to your inventory successfully!");
      setFormData({
        productName: "",
        price: "",
        category: "",
        imageUrl: "",
        description: "",
        quantity: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 760 }}>
      <div className="mb-4">
        <h1 className="h3 fw-bold text-dark mb-1">Add New Product</h1>
        <p className="text-secondary small mb-0">
          List a new item so nearby customers can discover and order it.
        </p>
      </div>

      <div className="card border-0 shadow-sm rounded-4 p-4">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label fw-semibold small text-secondary">
                Product Name
              </label>
              <input
                className="form-control"
                type="text"
                name="productName"
                placeholder="e.g., Fresh Organic Milk 1L"
                value={formData.productName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-sm-4">
              <label className="form-label fw-semibold small text-secondary">
                Price (₹)
              </label>
              <input
                className="form-control"
                type="number"
                min="0"
                name="price"
                placeholder="0"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-sm-4">
              <label className="form-label fw-semibold small text-secondary">
                Quantity
              </label>
              <input
                className="form-control"
                type="number"
                min="0"
                name="quantity"
                placeholder="0"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-sm-4">
              <label className="form-label fw-semibold small text-secondary">
                Category
              </label>
              <input
                className="form-control"
                type="text"
                name="category"
                placeholder="e.g., Dairy"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold small text-secondary">
                Image URL
              </label>
              <input
                className="form-control"
                type="url"
                name="imageUrl"
                placeholder="https://example.com/product.jpg"
                value={formData.imageUrl}
                onChange={handleChange}
                required
              />
              {formData.imageUrl && (
                <div className="mt-2 p-2 bg-light rounded-3 border d-inline-flex">
                  <img
                    src={formData.imageUrl}
                    alt="Preview"
                    style={{ height: 80, width: 80, objectFit: "contain" }}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold small text-secondary">
                Description
              </label>
              <textarea
                className="form-control"
                name="description"
                placeholder="Describe brand, size, quality, or key details..."
                value={formData.description}
                onChange={handleChange}
                rows={4}
                required
              />
            </div>

            <div className="col-12 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="nm-btn-primary px-4 py-2"
              >
                {loading ? "Adding Product..." : "+ Add Product"}
              </button>
            </div>
          </div>
        </form>

        {message && (
          <div className="alert alert-success mt-3 mb-0 rounded-3 small fw-semibold">
            {message}
          </div>
        )}
        {error && (
          <div className="alert alert-danger mt-3 mb-0 rounded-3 small fw-semibold">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddNewProduct;
