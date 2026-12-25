import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../../../config/api";
import "./AdminUsers.css";

const AdminUsers = () => {
  const navigate = useNavigate();

  const [blockedUsers, setBlockedUsers] = useState([]);
  const [unblockedUsers, setUnblockedUsers] = useState([]);
  const [blockedNormalUsers, setBlockedNormalUsers] = useState([]);
  const [unblockedNormalUsers, setUnblockedNormalUsers] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [activeSection, setActiveSection] = useState("retailers");
  const [totalRetailers, setTotalRetailers] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [totalRequests, setTotalRequests] = useState(0);
  const [orders, setOrders] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const [toast, setToast] = useState("");

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/api/users`, {
        credentials: "include",
      });
      const data = await res.json();

      if (!res.ok || !Array.isArray(data)) {
        console.error("Failed to load users:", data);
        return;
      }

      const unblockedR = data.filter((u) => !u.block && u.role === "retailer");
      const blockedR = data.filter((u) => u.block && u.role === "retailer");
      const unblockedC = data.filter((u) => !u.block && u.role === "user");
      const blockedC = data.filter((u) => u.block && u.role === "user");

      setUnblockedUsers(unblockedR);
      setBlockedUsers(blockedR);
      setUnblockedNormalUsers(unblockedC);
      setBlockedNormalUsers(blockedC);

      setTotalRetailers(unblockedR.length + blockedR.length);
      setTotalCustomers(unblockedC.length + blockedC.length);
    } catch (error) {
      console.error("Failed to load users", error);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await fetch(`${API_URL}/api/pendingRetailers`, {
        credentials: "include",
      });
      const data = await res.json();

      if (!res.ok || !Array.isArray(data)) {
        console.error("Failed to load requests:", data);
        return;
      }

      setPendingRequests(data);
      setTotalRequests(data.length);
    } catch (err) {
      console.error("Failed to load requests", err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_URL}/api/admin/orders`, {
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok || !Array.isArray(data)) {
        console.error("Failed to fetch orders:", data);
        return;
      }
      setOrders(data);
      setTotalOrders(data.length);
    } catch (err) {
      console.error("Failed to fetch orders", err);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchRequests();
    fetchOrders();
  }, []);

  const handleBlockToggle = async (id) => {
    try {
      const res = await fetch(`${API_URL}/block_unblock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ userid: id }),
      });
      const result = await res.json();
      notify(result.message || "Status updated");
      fetchUsers();
    } catch (error) {
      console.error("Error updating user", error);
    }
  };

  const handleApprove = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/approveRetailer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ userId: id }),
      });
      const result = await res.json();
      notify(result.message || "Retailer approved");
      fetchRequests();
      fetchUsers();
    } catch (error) {
      console.error("Error approving retailer", error);
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/rejectRetailer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ userId: id }),
      });
      const result = await res.json();
      notify(result.message || "Retailer rejected");
      fetchRequests();
      fetchUsers();
    } catch (error) {
      console.error("Error rejecting retailer", error);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const res = await fetch(`${API_URL}/api/admin/updateOrderStatus`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ orderId, status }),
      });
      const result = await res.json();
      notify(result.message || "Order status updated");
      fetchOrders();
    } catch (err) {
      console.error("Order update failed", err);
    }
  };

  const statusBadge = (status) => {
    if (status === "CONFIRMED" || status === "PAID") return "bg-success-subtle text-success";
    if (status === "CANCELLED" || status === "FAILED") return "bg-danger-subtle text-danger";
    return "bg-warning-subtle text-warning-emphasis";
  };

  return (
    <div className="nm-admin-shell">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
        <div>
          <h1 className="h3 fw-bold text-dark mb-1">Admin Dashboard</h1>
          <p className="text-secondary small mb-0">
            Manage retailer approvals, accounts, and marketplace orders.
          </p>
        </div>

        <button
          className="nm-btn-primary"
          onClick={() => navigate("/addRetailer")}
        >
          + Add Retailer Account
        </button>
      </div>

      {toast && (
        <div className="alert alert-primary d-flex align-items-center justify-content-between py-2 px-3 rounded-3 shadow-sm mb-4">
          <span className="fw-semibold small">{toast}</span>
          <button
            className="btn-close btn-sm"
            onClick={() => setToast("")}
            aria-label="Close"
          />
        </div>
      )}

      {/* KPI Row */}
      <div className="row g-3 mb-4">
        {[
          { label: "Total Retailers", value: totalRetailers, icon: "🏪", tone: "text-primary" },
          { label: "Pending Approvals", value: totalRequests, icon: "⏳", tone: "text-warning" },
          { label: "Total Customers", value: totalCustomers, icon: "👥", tone: "text-success" },
          { label: "Total Orders", value: totalOrders, icon: "📦", tone: "text-dark" },
        ].map((kpi) => (
          <div className="col-6 col-lg-3" key={kpi.label}>
            <div className="card border-0 shadow-sm rounded-4 p-3 p-md-4 h-100 nm-admin-kpi">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="small fw-semibold text-secondary">{kpi.label}</span>
                <span className="fs-5">{kpi.icon}</span>
              </div>
              <div className={`display-6 fw-bold mb-0 ${kpi.tone}`}>{kpi.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <ul className="nav nav-pills gap-2 mb-4 bg-white p-2 rounded-4 shadow-sm border">
        {[
          { id: "retailers", label: `Retailers (${totalRetailers})` },
          { id: "users", label: `Customers (${totalCustomers})` },
          { id: "orders", label: `Orders (${totalOrders})` },
        ].map((tab) => (
          <li className="nav-item" key={tab.id}>
            <button
              className={`nav-link fw-semibold rounded-3 px-4 ${
                activeSection === tab.id ? "active" : "text-secondary"
              }`}
              style={
                activeSection === tab.id
                  ? { backgroundColor: "#6d28d9", color: "#fff" }
                  : undefined
              }
              onClick={() => setActiveSection(tab.id)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      {/* ================= RETAILERS TAB ================= */}
      {activeSection === "retailers" && (
        <div className="d-flex flex-column gap-4">
          {/* Pending Requests */}
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="card-header bg-white border-bottom py-3 px-4 d-flex align-items-center justify-content-between">
              <h2 className="h6 fw-bold mb-0">Pending Retailer Requests</h2>
              <span className="badge bg-warning-subtle text-warning-emphasis rounded-pill px-3">
                {pendingRequests.length} Pending
              </span>
            </div>
            <div className="table-responsive">
              <table className="table table-hover mb-0 nm-admin-table">
                <thead className="table-light">
                  <tr>
                    <th className="px-4">Name</th>
                    <th>Email</th>
                    <th>Shop</th>
                    <th>Category</th>
                    <th>Address</th>
                    <th className="text-end px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingRequests.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center text-secondary py-4">
                        No pending retailer requests right now.
                      </td>
                    </tr>
                  ) : (
                    pendingRequests.map((r) => (
                      <tr key={r._id}>
                        <td className="px-4 fw-semibold">{r.name}</td>
                        <td>{r.email}</td>
                        <td className="fw-semibold">{r.shopName}</td>
                        <td>
                          <span className="badge bg-light text-dark border">{r.productType}</span>
                        </td>
                        <td className="text-secondary">
                          {r.address?.at}, {r.address?.city} – {r.address?.pincode}
                        </td>
                        <td className="text-end px-4 text-nowrap">
                          <button
                            className="btn btn-success btn-sm me-2 fw-semibold"
                            onClick={() => handleApprove(r._id.toString())}
                          >
                            Approve
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm fw-semibold"
                            onClick={() => handleReject(r._id.toString())}
                          >
                            Reject
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="row g-4">
            {/* Active Retailers */}
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
                <div className="card-header bg-white border-bottom py-3 px-4 d-flex align-items-center justify-content-between">
                  <h2 className="h6 fw-bold mb-0">Active Retailers</h2>
                  <span className="badge bg-success-subtle text-success rounded-pill px-3">
                    {unblockedUsers.length}
                  </span>
                </div>
                <div className="table-responsive">
                  <table className="table table-hover mb-0 nm-admin-table">
                    <thead className="table-light">
                      <tr>
                        <th className="px-4">Name</th>
                        <th>Email</th>
                        <th className="text-end px-4">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {unblockedUsers.length === 0 ? (
                        <tr>
                          <td colSpan="3" className="text-center text-secondary py-4">
                            No active retailers.
                          </td>
                        </tr>
                      ) : (
                        unblockedUsers.map((u) => (
                          <tr key={u._id}>
                            <td className="px-4 fw-semibold">{u.name}</td>
                            <td className="text-secondary">{u.email}</td>
                            <td className="text-end px-4">
                              <button
                                className="btn btn-outline-danger btn-sm fw-semibold"
                                onClick={() => handleBlockToggle(u._id)}
                              >
                                Block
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

            {/* Blocked Retailers */}
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
                <div className="card-header bg-white border-bottom py-3 px-4 d-flex align-items-center justify-content-between">
                  <h2 className="h6 fw-bold mb-0">Blocked Retailers</h2>
                  <span className="badge bg-danger-subtle text-danger rounded-pill px-3">
                    {blockedUsers.length}
                  </span>
                </div>
                <div className="table-responsive">
                  <table className="table table-hover mb-0 nm-admin-table">
                    <thead className="table-light">
                      <tr>
                        <th className="px-4">Name</th>
                        <th>Email</th>
                        <th className="text-end px-4">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {blockedUsers.length === 0 ? (
                        <tr>
                          <td colSpan="3" className="text-center text-secondary py-4">
                            No blocked retailers.
                          </td>
                        </tr>
                      ) : (
                        blockedUsers.map((u) => (
                          <tr key={u._id}>
                            <td className="px-4 fw-semibold">{u.name}</td>
                            <td className="text-secondary">{u.email}</td>
                            <td className="text-end px-4">
                              <button
                                className="btn btn-success btn-sm fw-semibold"
                                onClick={() => handleBlockToggle(u._id)}
                              >
                                Unblock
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
          </div>
        </div>
      )}

      {/* ================= CUSTOMERS TAB ================= */}
      {activeSection === "users" && (
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
              <div className="card-header bg-white border-bottom py-3 px-4 d-flex align-items-center justify-content-between">
                <h2 className="h6 fw-bold mb-0">Active Customers</h2>
                <span className="badge bg-success-subtle text-success rounded-pill px-3">
                  {unblockedNormalUsers.length}
                </span>
              </div>
              <div className="table-responsive">
                <table className="table table-hover mb-0 nm-admin-table">
                  <thead className="table-light">
                    <tr>
                      <th className="px-4">Name</th>
                      <th>Email</th>
                      <th className="text-end px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {unblockedNormalUsers.length === 0 ? (
                      <tr>
                        <td colSpan="3" className="text-center text-secondary py-4">
                          No active customers.
                        </td>
                      </tr>
                    ) : (
                      unblockedNormalUsers.map((u) => (
                        <tr key={u._id}>
                          <td className="px-4 fw-semibold">{u.name}</td>
                          <td className="text-secondary">{u.email}</td>
                          <td className="text-end px-4">
                            <button
                              className="btn btn-outline-danger btn-sm fw-semibold"
                              onClick={() => handleBlockToggle(u._id)}
                            >
                              Block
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

          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
              <div className="card-header bg-white border-bottom py-3 px-4 d-flex align-items-center justify-content-between">
                <h2 className="h6 fw-bold mb-0">Blocked Customers</h2>
                <span className="badge bg-danger-subtle text-danger rounded-pill px-3">
                  {blockedNormalUsers.length}
                </span>
              </div>
              <div className="table-responsive">
                <table className="table table-hover mb-0 nm-admin-table">
                  <thead className="table-light">
                    <tr>
                      <th className="px-4">Name</th>
                      <th>Email</th>
                      <th className="text-end px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blockedNormalUsers.length === 0 ? (
                      <tr>
                        <td colSpan="3" className="text-center text-secondary py-4">
                          No blocked customers.
                        </td>
                      </tr>
                    ) : (
                      blockedNormalUsers.map((u) => (
                        <tr key={u._id}>
                          <td className="px-4 fw-semibold">{u.name}</td>
                          <td className="text-secondary">{u.email}</td>
                          <td className="text-end px-4">
                            <button
                              className="btn btn-success btn-sm fw-semibold"
                              onClick={() => handleBlockToggle(u._id)}
                            >
                              Unblock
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
        </div>
      )}

      {/* ================= ORDERS TAB ================= */}
      {activeSection === "orders" && (
        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
          <div className="card-header bg-white border-bottom py-3 px-4 d-flex align-items-center justify-content-between">
            <h2 className="h6 fw-bold mb-0">All Marketplace Orders</h2>
            <span className="badge bg-primary-subtle text-primary rounded-pill px-3">
              {orders.length} Orders
            </span>
          </div>
          <div className="table-responsive">
            <table className="table table-hover mb-0 nm-admin-table">
              <thead className="table-light">
                <tr>
                  <th className="px-4">Order ID</th>
                  <th>Customer</th>
                  <th>Shop</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th className="text-end px-4">Update Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center text-secondary py-4">
                      No orders found yet.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order._id}>
                      <td className="px-4 font-monospace small text-secondary">
                        {order._id.slice(-8)}
                      </td>
                      <td className="fw-semibold">{order.userId?.name || "—"}</td>
                      <td>{order.retailerId?.shopName || "—"}</td>
                      <td className="fw-bold">₹{order.totalAmount}</td>
                      <td>
                        <span className={`badge rounded-pill ${statusBadge(order.payment?.status)}`}>
                          {order.payment?.status || "PENDING"}
                        </span>
                      </td>
                      <td>
                        <span className={`badge rounded-pill ${statusBadge(order.orderStatus)}`}>
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="text-end px-4 text-nowrap">
                        <div className="btn-group btn-group-sm" role="group">
                          <button
                            className="btn btn-outline-warning"
                            onClick={() => updateOrderStatus(order._id, "PLACED")}
                          >
                            Placed
                          </button>
                          <button
                            className="btn btn-outline-success"
                            onClick={() => updateOrderStatus(order._id, "CONFIRMED")}
                          >
                            Confirm
                          </button>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => updateOrderStatus(order._id, "CANCELLED")}
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
