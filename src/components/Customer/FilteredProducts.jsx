import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API_URL from "../../config/api";
import "./Products.css";

const FilteredProducts = () => {
  const navigate = useNavigate();
  const { retailerId } = useParams();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/filteredproducts/${retailerId}`, {
          credentials: "include",
        });

        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch retailer products:", err);
        setProducts([]);
      }
    };

    if (retailerId) {
      loadProducts();
    }
  }, [retailerId]);

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return products;

    return products.filter(
      (p) =>
        p.productName?.toLowerCase().includes(search.toLowerCase()) ||
        p.category?.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const showToast = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(""), 2600);
  };

  const addCart = async (id) => {
    try {
      const res = await fetch(`${API_URL}/addCart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ productId: id }),
      });

      const result = await res.json();
      showToast(result.message || (res.ok ? "Added to cart" : "Could not add item"));
    } catch (err) {
      console.error("Error adding to cart:", err);
      showToast("Network error while adding to cart");
    }
  };

  return (
    <div className="nm-catalog-wrapper">
      <div className="nm-search-bar">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search inside this shop..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="nm-empty-state">
          <h3>No products available</h3>
          <p>This shop hasn't listed matching products yet.</p>
        </div>
      ) : (
        <div className="nm-products-grid">
          {filteredProducts.map((p) => {
            const outOfStock = p.quantity !== undefined && p.quantity <= 0;
            return (
              <article
                className="nm-product-card"
                key={p._id}
                onClick={() => navigate(`/productDetail/${p._id}`)}
              >
                <div className="nm-product-img-wrap">
                  {p.category && (
                    <span className="nm-product-cat-badge">{p.category}</span>
                  )}
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.productName} />
                  ) : (
                    <span>No Image</span>
                  )}
                </div>

                <div className="nm-product-body">
                  <h3 className="nm-product-title">{p.productName}</h3>
                  <span className={`nm-product-stock ${outOfStock ? "out" : ""}`}>
                    {outOfStock ? "Out of stock" : "In stock"}
                  </span>

                  <div className="nm-product-footer">
                    <span className="nm-product-price">₹{p.price}</span>
                    <button
                      className="nm-add-cart-btn"
                      disabled={outOfStock}
                      onClick={(e) => {
                        e.stopPropagation();
                        addCart(p._id);
                      }}
                    >
                      {outOfStock ? "Sold Out" : "+ Add"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {feedback && <div className="nm-cart-feedback">{feedback}</div>}
    </div>
  );
};

export default FilteredProducts;
