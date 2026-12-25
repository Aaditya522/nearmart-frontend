import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/common/NavBar/NavBar.jsx";
import Footer from "../components/common/Footer/Footer.jsx";
import API_URL from "../config/api";
import "../styles/ProductDetail.css";

export default function ProductDetail() {
  const navigate = useNavigate();
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [retailer, setRetailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_URL}/productDetail/${productId}`, {
          credentials: "include",
        });

        const data = await res.json();
        if (!res.ok) {
          setProduct(null);
          setRetailer(null);
          return;
        }

        setProduct(data.product);
        setRetailer(data.retailer);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const addCart = async (id) => {
    try {
      const res = await fetch(`${API_URL}/addCart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ productId: id }),
      });

      const result = await res.json();
      setFeedback(result.message || (res.ok ? "Added to cart" : "Could not add item"));
      setTimeout(() => setFeedback(""), 2600);
    } catch (err) {
      console.error("Error adding to cart:", err);
      setFeedback("Network error while adding to cart");
      setTimeout(() => setFeedback(""), 2600);
    }
  };

  const outOfStock = product && product.quantity !== undefined && product.quantity <= 0;

  return (
    <div className="nm-page-shell">
      <Navbar />

      <main className="nm-detail-page">
        <button
          className="nm-btn-secondary nm-detail-back"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        {loading ? (
          <div className="nm-empty-state">
            <h3>Loading product details...</h3>
          </div>
        ) : !product ? (
          <div className="nm-empty-state">
            <h3>Product Not Found</h3>
            <p>This item may have been removed by the retailer.</p>
          </div>
        ) : (
          <div className="nm-detail-card">
            <div className="nm-detail-media">
              <img src={product.imageUrl} alt={product.productName} />
            </div>

            <div className="nm-detail-info">
              <span className="nm-detail-cat">{product.category}</span>
              <h1 className="nm-detail-title">{product.productName}</h1>

              <div className="nm-detail-price-row">
                <span className="nm-detail-price">₹{product.price}</span>
                <span className={`nm-stock-badge ${outOfStock ? "out" : ""}`}>
                  {outOfStock
                    ? "Out of stock"
                    : `${product.quantity} available`}
                </span>
              </div>

              <p className="nm-detail-desc">{product.description}</p>

              <button
                className="nm-btn-primary nm-detail-cta"
                disabled={outOfStock}
                onClick={() => addCart(product._id)}
              >
                {outOfStock ? "Out of Stock" : "🛒 Add to Cart"}
              </button>

              {retailer && (
                <div className="nm-sold-by">
                  <span className="nm-sold-by-label">Sold By</span>
                  <div
                    className="nm-seller-card"
                    onClick={() => navigate(`/home2/${retailer._id}`)}
                  >
                    <img
                      src={`${API_URL}/uploads/${retailer.shopImage}`}
                      alt={retailer.shopName}
                    />
                    <div>
                      <h3>{retailer.shopName}</h3>
                      <p>{retailer.productType}</p>
                      <p>
                        {retailer.address?.city} — {retailer.address?.pincode}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {feedback && <div className="nm-cart-feedback">{feedback}</div>}

      <Footer />
    </div>
  );
}
