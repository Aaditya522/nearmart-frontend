import React from "react";
import AllUsers from "../components/Admin/all_users/AdminUsers";
import NavBar from "../components/common/NavBar/NavBar.jsx";

const Dashboard = () => {
  return (
    <div>
        <NavBar/>
        <AllUsers/>
    </div>
  );
};

export default Dashboard;