import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/common/NavBar/NavBar";
import Footer from "../components/common/Footer/Footer";
import API_URL from "../config/api";
import "../styles/Cart.css";

const Cart = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPrice, setTotalPrice] = useState(0);
  const [retailerName, setRetailerName] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    let total = 0;
    products.forEach((item) => {
      total += item.productPrice * item.quantity;
    });
    setTotalPrice(total);
  }, [products]);

  useEffect(() => {
    fetch(`${API_URL}/cart`, {
      method: "GET",
      credentials: "include",
    })
      .then(async (res) => {
        const data = await res.json();

        if (data.message) {
          if (data.message === "Not logged in") {
            navigate("/login");
            return;
          }

          if (data.message === "Not authorized, Only Customers Have Cart!") {
            if (data.role === "admin") navigate("/adminDashboard");
            if (data.role === "retailer") navigate("/retailerDashboard");
            return;
          }
        }

        if (!data.products || data.products.length === 0) {
          setProducts([]);
          setLoading(false);
          return;
        }

        setRetailerName(data.retailerName || "");
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Cart fetch error:", err);
        setLoading(false);
      });
  }, [navigate]);

  const updateQuantity = async (cartId, newQty) => {
    if (newQty < 1) return;

    try {
      const res = await fetch(`${API_URL}/update-quantity`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ cartId, quantity: newQty }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Failed to update quantity");
        return;
      }

      setProducts((prev) =>
        prev.map((item) =>
          item._id === cartId ? { ...item, quantity: data.quantity } : item
        )
      );

      if (newQty > data.quantity) {
        alert(`Only ${data.quantity} items available in stock`);
      }
    } catch (err) {
      console.error("Quantity update failed", err);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      const res = await fetch(`${API_URL}/removeProduct`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ cartItemId }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Failed to remove item");
        return;
      }

      setProducts((prev) => {
        const updated = prev.filter((item) => item._id !== cartItemId);
        if (updated.length === 0) {
          setRetailerName("");
        }
        return updated;
      });
    } catch (error) {
      console.error("Remove cart item error:", error);
    }
  };

  const orderNow = async () => {
    setPlacingOrder(true);
    try {
      const res = await fetch(`${API_URL}/createOrder`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Failed to create order");
        return;
      }

      navigate(`/order/${data.orderId}`);
    } catch (error) {
      console.error("Order creation error:", error);
      alert("Something went wrong while placing order");
    } finally {
      setPlacingOrder(false);
    }
  };

  const itemCount = products.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="nm-page-shell">
      <NavBar />

      <main className="nm-cart-page">
        <div className="nm-cart-header">
          <h1>Your Cart</h1>
          {retailerName && (
            <span className="nm-shop-pill">🏪 {retailerName}</span>
          )}
        </div>

        {loading ? (
          <div className="nm-empty-state">
            <h3>Loading your cart...</h3>
          </div>
        ) : products.length === 0 ? (
          <div className="nm-empty-cart">
            <div className="nm-empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Browse nearby retailers and add items to get started.</p>
            <button className="nm-btn-primary" onClick={() => navigate("/home")}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="nm-cart-layout">
            <section className="nm-cart-items" aria-label="Cart items">
              {products.map((item) => (
                <article className="nm-cart-item" key={item._id}>
                  <div
                    className="nm-cart-item-img"
                    onClick={() => navigate(`/productDetail/${item.productId}`)}
                  >
                    <img src={item.imageUrl} alt={item.productName} />
                  </div>

                  <div className="nm-cart-item-info">
                    <h3
                      className="nm-cart-item-title"
                      onClick={() => navigate(`/productDetail/${item.productId}`)}
                    >
                      {item.productName}
                    </h3>
                    <div className="nm-cart-item-unit">
                      ₹{item.productPrice} per item
                    </div>

                    <div className="nm-cart-controls">
                      <div className="nm-qty-stepper">
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(item._id, Number(e.target.value))
                          }
                          aria-label="Item quantity"
                        />
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        className="nm-remove-link"
                        onClick={() => removeFromCart(item._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="nm-cart-item-total">
                    ₹{item.productPrice * item.quantity}
                  </div>
                </article>
              ))}
            </section>

            <aside className="nm-cart-summary" aria-label="Order summary">
              <h2>Order Summary</h2>

              <div className="nm-summary-row">
                <span>Items ({itemCount})</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="nm-summary-row free">
                <span>Local Delivery</span>
                <span>Free</span>
              </div>

              <hr className="nm-summary-divider" />

              <div className="nm-summary-total">
                <span>Total</span>
                <span>₹{totalPrice}</span>
              </div>

              <button
                className="nm-btn-primary nm-checkout-btn"
                onClick={orderNow}
                disabled={placingOrder}
              >
                {placingOrder ? "Creating Order..." : "Proceed to Checkout"}
              </button>

              <p className="nm-summary-note">
                Orders are fulfilled directly by {retailerName || "your local retailer"}.
              </p>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
