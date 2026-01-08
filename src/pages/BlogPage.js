import React, { useEffect, useState } from "react";
import axios from "axios";

const BlogPage = () => {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await axios.get("http://localhost:5000/blogs");
                setBlogs(res.data);
            } catch (error) {
                console.error("Error fetching blogs:", error);
            }
        };

        fetchBlogs();
    }, []);

    return (
        <div style={{ padding: "40px" }}>
            <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
                Patient Recovery Blogs
            </h1>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "20px",
                }}
            >
                {blogs.map((blog) => (
                    <div
                        key={blog._id}
                        style={{
                            border: "1px solid #ddd",
                            borderRadius: "10px",
                            overflow: "hidden", // 🔥 VERY IMPORTANT
                            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                            background: "#fff",
                        }}
                    >
                        {/* Image */}
                        <div style={{ width: "100%", height: "200px", overflow: "hidden" }}>
                            <img
                                src={blog.imageUrl}
                                alt={blog.title}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    display: "block",
                                    padding: "10px",

                                }}
                            />
                        </div>

                        {/* Content */}
                        <div style={{ padding: "15px" }}>
                            <h3 style={{ marginBottom: "8px" }}>{blog.title}</h3>
                            <p style={{ color: "#555", fontSize: "14px" }}>
                                {blog.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BlogPage;
