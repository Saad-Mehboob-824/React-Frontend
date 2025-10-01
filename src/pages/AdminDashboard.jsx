import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "../component/AdminHeader";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const items = [
    { title: "Order Management", icon: "📦", path: "/orders" },
    { title: "Menu Management", icon: "📋", path: "/MenuManagement" },
    { title: "Employee Management", icon: "👥", path: "/employees" },
    { title: "Reports & Analytics", icon: "📊", path: "/reports" },
  ];

  return (
    <div className="dashboard">
      {/* Header + Sidebar combined */}
      <AdminHeader
        user={user}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        items={items}
        navigate={navigate}
      />

      {/* Grid */}
      <main className="dashboard-grid">
        {items.map((item, index) => (
          <div
            className="dashboard-card"
            key={index}
            onClick={() => navigate(item.path)}
          >
            <div className="card-icon">{item.icon}</div>
            <h3 className="card-title">{item.title}</h3>
          </div>
        ))}
      </main>
    </div>
  );
}

export default AdminDashboard;
