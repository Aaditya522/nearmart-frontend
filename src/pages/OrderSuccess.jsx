import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, Button, Banner } from "@astryxdesign/core";
import NavBar from "../components/common/NavBar/NavBar";
import Footer from "../components/common/Footer/Footer";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="nm-page-shell">
      <NavBar />

      <main className="container py-5" style={{ maxWidth: 520 }}>
        <Card elevation="low" padding={6}>
          <div className="d-flex flex-column gap-4 text-center">
            <Banner
              status="success"
              title="Order placed successfully!"
              description="Thank you for shopping local with NearMART. You can track your order status anytime in Order History."
            />

            <div className="d-flex flex-wrap gap-2 justify-content-center">
              <Button
                variant="primary"
                size="lg"
                label="Continue Shopping"
                onClick={() => navigate("/home")}
              />
              <Button
                variant="secondary"
                size="lg"
                label="View My Orders"
                onClick={() => navigate("/myOrders")}
              />
            </div>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default OrderSuccess;
