import { Routes, Route, Link, Navigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Employee from "./pages/Employee";
import Customer from "./pages/Customer";
import MenuPage from "./pages/MenuPage";
import CategoryPage from "./component/trying";


import "./App.css";

export default function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/employee" element={<Employee />} />
        <Route path="/customer" element={<Customer />} />
        <Route path="/customCategoryPage" element={<CategoryPage />} />

        <Route path="/MenuManagement" element={<MenuPage />} />
        <Route path="*" element={<p>404 - Page not found</p>} />
      </Routes>
    </div>
  );
}
