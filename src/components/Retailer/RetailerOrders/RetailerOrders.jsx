import React, { useEffect, useState } from "react";
import API_URL from "../../../config/api";
import "./RetailerOrders.css";

const RetailerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("COMPLETED");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch(`${API_URL}/retailerOrders`, {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();
        if (!res.ok) {
          setError(data.message || "Failed to fetch orders");
          return;
        }
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Server error while loading orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const pendingOrders = orders.filter((order) => order.orderStatus === "PLACED");
  const completedOrders = orders.filter(
    (order) => order.orderStatus === "CONFIRMED" && order.payment?.status === "PAID"
  );
  const failedOrders = orders.filter(
    (order) => order.orderStatus === "CANCELLED" || order.payment?.status === "FAILED"
  );

  const getVisibleOrders = () => {
    if (activeTab === "PENDING") return pendingOrders;
    if (activeTab === "COMPLETED") return completedOrders;
    if (activeTab === "FAILED") return failedOrders;
    return [];
  };

  const badgeTone = (status) => {
    if (status === "CONFIRMED") return "bg-success-subtle text-success";
    if (status === "CANCELLED") return "bg-danger-subtle text-danger";
    return "bg-warning-subtle text-warning-emphasis";
  };

  if (loading) {
    return (
      <div className="card border-0 shadow-sm rounded-4 p-5 text-center text-secondary">
        Loading your orders...
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger rounded-4">{error}</div>;
  }

  const visible = getVisibleOrders();

  return (
    <div>
      <div className="mb-4">
        <h1 className="h3 fw-bold text-dark mb-1">Orders Overview</h1>
        <p className="text-secondary small mb-0">
          Track confirmed, pending, and cancelled customer orders.
        </p>
      </div>

      {/* KPI Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 p-md-4 h-100">
            <span className="small fw-semibold text-secondary mb-1">Confirmed Orders</span>
            <div className="display-6 fw-bold text-success mb-0">{completedOrders.length}</div>
          </div>
        </div>
        <div className="col-12 col-sm-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 p-md-4 h-100">
            <span className="small fw-semibold text-secondary mb-1">Pending Orders</span>
            <div className="display-6 fw-bold text-warning mb-0">{pendingOrders.length}</div>
          </div>
        </div>
        <div className="col-12 col-sm-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 p-md-4 h-100">
            <span className="small fw-semibold text-secondary mb-1">Failed / Cancelled</span>
            <div className="display-6 fw-bold text-danger mb-0">{failedOrders.length}</div>
          </div>
        </div>
      </div>

      {/* Tab Pills */}
      <ul className="nav nav-pills gap-2 bg-white p-2 rounded-4 shadow-sm border mb-4">
        {[
          { id: "COMPLETED", label: `Confirmed (${completedOrders.length})` },
          { id: "PENDING", label: `Pending (${pendingOrders.length})` },
          { id: "FAILED", label: `Failed (${failedOrders.length})` },
        ].map((t) => (
          <li className="nav-item" key={t.id}>
            <button
              className={`nav-link fw-semibold rounded-3 px-4 ${
                activeTab === t.id ? "active" : "text-secondary"
              }`}
              style={
                activeTab === t.id
                  ? { backgroundColor: "#6d28d9", color: "#fff" }
                  : undefined
              }
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Order List */}
      {visible.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4 p-5 text-center text-secondary">
          <div className="fs-2 mb-2">📭</div>
          <h3 className="h6 fw-bold text-dark mb-1">No orders in this tab</h3>
          <p className="small mb-0">Orders matching this status will appear here automatically.</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {visible.map((order) => (
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden" key={order._id}>
              <div className="card-header bg-white border-bottom py-3 px-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div className="d-flex align-items-center gap-2 flex-wrap">
                  <span className="font-monospace small text-secondary fw-semibold">
                    #{order._id.slice(-8)}
                  </span>
                  <span className={`badge rounded-pill px-3 ${badgeTone(order.orderStatus)}`}>
                    {order.orderStatus}
                  </span>
                </div>
                <span className="fs-5 fw-bold text-dark">₹{order.totalAmount}</span>
              </div>

              <div className="card-body px-4 py-3">
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <span className="text-uppercase small fw-bold text-secondary d-block mb-1">
                      Customer
                    </span>
                    <div className="fw-semibold text-dark">{order.userId?.name || "—"}</div>
                    <div className="small text-secondary">{order.userId?.email || ""}</div>
                  </div>
                  <div className="col-md-6">
                    <span className="text-uppercase small fw-bold text-secondary d-block mb-1">
                      Delivery Address
                    </span>
                    <div className="small text-dark">
                      {order.userId?.address?.at}, {order.userId?.address?.city} —{" "}
                      {order.userId?.address?.pincode}
                    </div>
                  </div>
                </div>

                <div className="bg-light rounded-3 p-3 border">
                  <span className="text-uppercase small fw-bold text-secondary d-block mb-2">
                    Ordered Items
                  </span>
                  <div className="d-flex flex-column gap-1">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="d-flex align-items-center justify-content-between small"
                      >
                        <span className="fw-semibold text-dark">
                          {item.productName}{" "}
                          <span className="text-secondary fw-normal">× {item.quantity}</span>
                        </span>
                        <span className="fw-semibold text-dark">₹{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RetailerOrders;
