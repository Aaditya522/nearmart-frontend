import React from "react";
import AllUsers from "../components/Admin/all_users/AdminUsers";
import NavBar from "../components/common/NavBar/NavBar.jsx";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <NavBar />
      <AllUsers />
    </div>
  );
};

export default Dashboard;
