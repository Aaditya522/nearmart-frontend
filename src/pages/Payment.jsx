import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button, Banner } from "@astryxdesign/core";
import NavBar from "../components/common/NavBar/NavBar";
import Footer from "../components/common/Footer/Footer";
import API_URL from "../config/api";

const Payment = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/mockPayment`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || "Payment failed. Please try again.");
        return;
      }

      navigate("/order-success");
    } catch (err) {
      setError("Network error while processing payment.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="nm-page-shell">
      <NavBar />

      <main className="container py-5" style={{ maxWidth: 520 }}>
        <Card elevation="low" padding={6}>
          <div className="d-flex flex-column gap-4">
            <div>
              <h1 className="h4 fw-bold text-dark mb-1">Complete Payment</h1>
              <p className="text-secondary small mb-0">
                Demo checkout gateway is enabled for safe testing.
              </p>
            </div>

            {error && (
              <Banner status="error" title="Payment failed" description={error} />
            )}

            <div className="bg-light rounded-3 p-3 border d-flex flex-column gap-2">
              <div className="d-flex justify-content-between small">
                <span className="text-secondary fw-semibold">Order ID</span>
                <span className="font-monospace text-dark">{orderId}</span>
              </div>
              <div className="d-flex justify-content-between small">
                <span className="text-secondary fw-semibold">Payment Mode</span>
                <span className="fw-semibold text-dark">Demo Gateway</span>
              </div>
            </div>

            <div className="d-flex flex-column gap-2">
              <Button
                variant="primary"
                size="lg"
                label={isLoading ? "Processing…" : "Pay Now"}
                isLoading={isLoading}
                onClick={handlePayment}
                width="100%"
              />
              <Button
                variant="ghost"
                label="Cancel"
                onClick={() => navigate(`/order/${orderId}`)}
                isDisabled={isLoading}
                width="100%"
              />
            </div>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default Payment;
