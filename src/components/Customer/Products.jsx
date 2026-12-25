import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../../config/api";
import "./Products.css";

const Products = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("none");

  const loadProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`, {
        credentials: "include",
      });
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      setProducts([]);
    }
  };

  useEffect(() => {
    if (search.trim() === "") {
      loadProducts();
    }
  }, [search]);

  const searchProducts = async () => {
    if (!search.trim()) {
      loadProducts();
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/products/search?query=${encodeURIComponent(search)}`,
        { credentials: "include" }
      );
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Search failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(() => {
    const cats = products.map((p) => p.category).filter(Boolean);
    return ["all", ...new Set(cats)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (category !== "all") {
      data = data.filter((p) => p.category === category);
    }

    if (sort === "low") {
      data.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      data.sort((a, b) => b.price - a.price);
    }

    return data;
  }, [products, category, sort]);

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

  const resetFilters = () => {
    setCategory("all");
    setSort("none");
    setSearch("");
  };

  return (
    <div className="nm-catalog-wrapper">
      <div className="nm-search-bar">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search products, groceries, essentials..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchProducts()}
        />
        <button className="nm-btn-primary" onClick={searchProducts}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      <div className="nm-catalog-layout">
        <aside className="nm-filter-sidebar" aria-label="Product filters">
          <div className="nm-filter-head">
            <h4>Filters</h4>
            {(category !== "all" || sort !== "none" || search) && (
              <button className="nm-filter-reset" onClick={resetFilters}>
                Reset
              </button>
            )}
          </div>

          <div className="nm-filter-group">
            <label>Category</label>
            <div className="nm-category-pills">
              {categories.map((c) => (
                <button
                  key={c}
                  className={`nm-category-pill ${category === c ? "active" : ""}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="nm-filter-group">
            <label htmlFor="nm-sort-select">Sort by Price</label>
            <select
              id="nm-sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="none">Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </aside>

        <div>
          {filteredProducts.length === 0 && !loading ? (
            <div className="nm-empty-state">
              <h3>No nearby products found</h3>
              <p>Try clearing filters, searching another term, or checking your pincode in Profile.</p>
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
        </div>
      </div>

      {feedback && <div className="nm-cart-feedback">{feedback}</div>}
    </div>
  );
};

export default Products;
