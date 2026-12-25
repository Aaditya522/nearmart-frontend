import { useEffect, useState } from "react";
import API_URL from "../../../config/api";
import "./RetailerProducts.css";

const RetailerProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(true);
  const [editValues, setEditValues] = useState({});

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/retailerProducts`, {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch products");
        }

        const list = Array.isArray(data) ? data : [];
        setProducts(list);
        setFilteredProducts(list);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = products.filter((p) =>
      p.productName?.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [search, products]);

  const updateProduct = async (id) => {
    const updates = editValues[id];
    const current = products.find((p) => p._id === id);

    if (!updates) {
      notify("No changes made for this product");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/update_product/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          price: Number(updates.price ?? current.price),
          quantity: Number(updates.quantity ?? current.quantity),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message);
      }

      setProducts((prev) => prev.map((p) => (p._id === id ? data.product : p)));
      setFilteredProducts((prev) =>
        prev.map((p) => (p._id === id ? data.product : p))
      );
      notify("Product updated successfully");
    } catch (err) {
      alert(err.message);
    }
  };

  const removeProduct = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?\nThis action cannot be undone."
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`${API_URL}/deleteProduct/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setProducts((prev) => prev.filter((p) => p._id !== id));
      setFilteredProducts((prev) => prev.filter((p) => p._id !== id));
      notify("Product deleted successfully");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditChange = (id, field, value) => {
    setEditValues((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value,
      },
    }));
  };

  if (loading) {
    return (
      <div className="card border-0 shadow-sm rounded-4 p-5 text-center text-secondary">
        Loading your inventory...
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger rounded-4">{error}</div>;
  }

  return (
    <div>
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
        <div>
          <h1 className="h3 fw-bold text-dark mb-1">Your Inventory</h1>
          <p className="text-secondary small mb-0">
            {products.length} listed product{products.length === 1 ? "" : "s"}
          </p>
        </div>

        <input
          type="text"
          placeholder="Search product by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-control shadow-sm"
          style={{ maxWidth: 300 }}
        />
      </div>

      {toast && (
        <div className="alert alert-success py-2 px-3 rounded-3 small fw-semibold mb-3">
          {toast}
        </div>
      )}

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="px-4 small text-uppercase text-secondary">Product</th>
                <th className="small text-uppercase text-secondary" style={{ width: 130 }}>
                  Quantity
                </th>
                <th className="small text-uppercase text-secondary" style={{ width: 140 }}>
                  Price (₹)
                </th>
                <th className="text-end px-4 small text-uppercase text-secondary">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center text-secondary py-5">
                    No matching products found.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p._id}>
                    <td className="px-4">
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="bg-light rounded-3 d-flex align-items-center justify-content-center flex-shrink-0 border"
                          style={{ width: 52, height: 52, overflow: "hidden" }}
                        >
                          {p.imageUrl ? (
                            <img
                              src={p.imageUrl}
                              alt={p.productName}
                              style={{ width: "100%", height: "100%", objectFit: "contain" }}
                            />
                          ) : (
                            <span className="small text-secondary">—</span>
                          )}
                        </div>
                        <div>
                          <div className="fw-semibold text-dark text-capitalize">
                            {p.productName}
                          </div>
                          {p.category && (
                            <span className="badge bg-light text-secondary border small">
                              {p.category}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    <td>
                      <input
                        type="number"
                        min="0"
                        className="form-control form-control-sm"
                        value={editValues[p._id]?.quantity ?? p.quantity}
                        onChange={(e) =>
                          handleEditChange(p._id, "quantity", e.target.value)
                        }
                      />
                    </td>

                    <td>
                      <input
                        type="number"
                        min="0"
                        className="form-control form-control-sm"
                        value={editValues[p._id]?.price ?? p.price}
                        onChange={(e) =>
                          handleEditChange(p._id, "price", e.target.value)
                        }
                      />
                    </td>

                    <td className="text-end px-4 text-nowrap">
                      <button
                        className="btn btn-sm text-white fw-semibold me-2"
                        style={{ backgroundColor: "#6d28d9" }}
                        onClick={() => updateProduct(p._id)}
                      >
                        Update
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm fw-semibold"
                        onClick={() => removeProduct(p._id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RetailerProducts;
