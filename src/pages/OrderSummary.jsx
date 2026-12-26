import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button, Banner, Spinner } from "@astryxdesign/core";
import NavBar from "../components/common/NavBar/NavBar";
import Footer from "../components/common/Footer/Footer";
import API_URL from "../config/api";

const OrderSummary = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/order/${orderId}`, {
      credentials: "include",
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Failed to load order");
        }
        setOrder(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [orderId]);

  return (
    <div className="nm-page-shell">
      <NavBar />

      <main className="container py-5" style={{ maxWidth: 620 }}>
        {loading && (
          <Card elevation="low" padding={6}>
            <div className="d-flex justify-content-center py-4">
              <Spinner size="lg" label="Loading order summary…" />
            </div>
          </Card>
        )}

        {!loading && error && (
          <div className="d-flex flex-column gap-3">
            <Banner status="error" title="Could not load order" description={error} />
            <Button
              variant="secondary"
              label="Back to Cart"
              onClick={() => navigate("/cart")}
            />
          </div>
        )}

        {!loading && order && (
          <Card elevation="low" padding={6}>
            <div className="d-flex flex-column gap-4">
              <div>
                <h1 className="h4 fw-bold text-dark mb-1">Order Summary</h1>
                <p className="text-secondary small mb-0">
                  Review your order details before completing payment.
                </p>
              </div>

              <div className="bg-light rounded-3 p-3 border d-flex flex-column gap-2">
                <div className="d-flex justify-content-between small">
                  <span className="text-secondary fw-semibold">Order ID</span>
                  <span className="font-monospace text-dark">{order._id}</span>
                </div>
                <div className="d-flex justify-content-between small">
                  <span className="text-secondary fw-semibold">Status</span>
                  <span className="fw-semibold text-dark">{order.orderStatus}</span>
                </div>
                <div className="d-flex justify-content-between small">
                  <span className="text-secondary fw-semibold">Payment</span>
                  <span className="fw-semibold text-dark">
                    {order.payment?.status || "PENDING"}
                  </span>
                </div>
                <hr className="my-1" />
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-bold text-dark">Total Amount</span>
                  <span className="fs-4 fw-bold text-dark">₹{order.totalAmount}</span>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {order.payment?.status !== "PAID" && (
                  <Button
                    variant="primary"
                    size="lg"
                    label="Proceed to Payment"
                    onClick={() => navigate(`/payment/${order._id}`)}
                    width="100%"
                  />
                )}
                <Button
                  variant="secondary"
                  label="View All Orders"
                  onClick={() => navigate("/myOrders")}
                  width="100%"
                />
              </div>
            </div>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default OrderSummary;
