import { Link, useNavigate } from "react-router-dom";

const AdminSidebar = () => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.clear();
        navigate("/admin/login");
    };

    return (
        <div
            style={{
                width: "220px",
                background: "#1f2937",
                color: "#fff",
                padding: "20px",
            }}
        >
            <h3 style={{ marginBottom: "30px" }}>Admin Panel</h3>

            <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                <Link to="/admin/dashboard" style={linkStyle}>
                    Dashboard
                </Link>

                <Link to="/admin/blogs" style={linkStyle}>
                    Manage Blogs
                </Link>

                <Link to="/admin/blogs/create" style={linkStyle}>
                    Create Blog
                </Link>

                <button
                    onClick={logout}
                    style={{
                        marginTop: "20px",
                        background: "red",
                        color: "white",
                        border: "none",
                        padding: "8px",
                        cursor: "pointer",
                    }}
                >
                    Logout
                </button>
            </nav>
        </div>
    );
};

const linkStyle = {
    color: "#fff",
    textDecoration: "none",
};

export default AdminSidebar;
