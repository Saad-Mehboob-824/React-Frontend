import React from "react";
import "./AdminHeader.css";

function AdminHeader({ user, sidebarOpen, setSidebarOpen, items, navigate }) {
  return (
    <>
      {/* Header */}
      <header className="dashboard-header">
        <div className="logo-section">
          <div className="menu-icon" onClick={() => setSidebarOpen(true)}>☰</div>
          <span className="logo">LOGO</span>
        </div>

        {/* Profile Picture */}
        {user?.profilePic ? (
          <img src={user.profilePic} alt="Profile" className="profile-pic" />
        ) : (
          <div className="profile-circle"></div>
        )}
      </header>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h3>Admin Panel</h3>
          <span className="close-btn" onClick={() => setSidebarOpen(false)}>×</span>
        </div>
        <ul className="sidebar-menu">
          {items.map((item, index) => (
            <li
              key={index}
              className="sidebar-item"
              onClick={() => {
                navigate(item.path);
                setSidebarOpen(false);
              }}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-title">{item.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default AdminHeader;
