import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminLayout.css";

const AdminLayout = ({ children }) => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const logout = () => {
        localStorage.clear();
        navigate("/admin/login");
    };

    return (
        <div className="admin-container">
            {/* Mobile Top Bar */}
            <div className="admin-topbar">
                <button onClick={() => setOpen(!open)}>☰</button>
                <h3>Admin Panel</h3>
            </div>

            {/* Sidebar */}
            <aside className={`admin-sidebar ${open ? "open" : ""}`}>
                <Link to="/admin/dashboard">Dashboard</Link>
                <Link to="/admin/blogs">Manage Blogs</Link>
                <Link to="/admin/blogs/create">Create Blog</Link>

                <button className="logout-btn" onClick={logout}>
                    Logout
                </button>
            </aside>

            {/* Main Content */}
            <main className="admin-content">{children}</main>
        </div>
    );
};

export default AdminLayout;
