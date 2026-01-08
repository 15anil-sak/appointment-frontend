import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminLayout from "./AdminLayout";

const AdminBlogList = () => {
    const [blogs, setBlogs] = useState([]);
    const navigate = useNavigate();

    // ✅ Fetch all blogs
    const fetchBlogs = async () => {
        try {
            const res = await axios.get("http://localhost:5000/blogs");
            setBlogs(res.data);
        } catch (error) {
            console.error("Error fetching blogs", error);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    // ✅ DELETE BLOG (ADMIN ONLY)
    const deleteBlog = async (id) => {
        const token = localStorage.getItem("token");

        if (!window.confirm("Are you sure you want to delete this blog?")) return;

        try {
            await axios.delete(
                `http://localhost:5000/blogs/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            // Refresh list after delete
            fetchBlogs();
        } catch (error) {
            console.error("Delete failed", error);
            alert("Unauthorized or server error");
        }
    };

    return (
        <AdminLayout>
            <h2>Manage Blogs</h2>

            {blogs.length === 0 && <p>No blogs found</p>}

            {blogs.map((blog) => (
                <div
                    key={blog._id}
                    style={{
                        background: "#fff",
                        padding: "15px",
                        marginBottom: "10px",
                        borderRadius: "6px",
                    }}
                >
                    <h4>{blog.title}</h4>

                    {/* ✅ EDIT BUTTON */}
                    <button
                        onClick={() => navigate(`/admin/blogs/edit/${blog._id}`)}
                        style={{
                            background: "#1976d2",
                            color: "white",
                            border: "none",
                            padding: "6px 10px",
                            marginRight: "10px",
                        }}
                    >
                        Edit
                    </button>

                    {/* ✅ DELETE BUTTON */}
                    <button
                        onClick={() => deleteBlog(blog._id)}
                        style={{
                            background: "red",
                            color: "white",
                            border: "none",
                            padding: "6px 10px",
                        }}
                    >
                        Delete
                    </button>
                </div>
            ))}
        </AdminLayout>
    );
};

export default AdminBlogList;
