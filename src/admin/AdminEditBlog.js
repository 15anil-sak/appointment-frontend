import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import AdminLayout from "./AdminLayout";

const AdminEditBlog = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        mediaType: "image",
        mediaUrl: "",
    });

    const token = localStorage.getItem("token");

    /* ================= FETCH BLOG ================= */
    useEffect(() => {
        axios
            .get(`http://localhost:5000/blogs/${id}`)
            .then((res) => {
                setFormData(res.data);
            })
            .catch(() => {
                toast.error("Failed to load blog");
            });
    }, [id]);

    /* ================= HANDLE CHANGE ================= */
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    /* ================= UPDATE BLOG ================= */
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            await axios.put(
                `http://localhost:5000/blogs/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success("Blog updated successfully 🎉");
            navigate("/admin/blogs");
        } catch (err) {
            toast.error("Update failed");
        }
    };

    return (
        <AdminLayout>
            <div style={styles.page}>
                <div style={styles.card}>
                    <h2 style={styles.heading}>Edit Blog</h2>

                    <form onSubmit={handleUpdate} style={styles.form}>
                        <input
                            type="text"
                            name="title"
                            placeholder="Blog Title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            style={styles.input}
                        />

                        <textarea
                            name="description"
                            placeholder="Blog Description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows="5"
                            style={styles.textarea}
                        />

                        <select
                            name="mediaType"
                            value={formData.mediaType}
                            onChange={handleChange}
                            style={styles.input}
                        >
                            <option value="image">Image</option>
                            <option value="video">Video</option>
                        </select>

                        <input
                            type="text"
                            name="mediaUrl"
                            placeholder="Media URL"
                            value={formData.mediaUrl}
                            onChange={handleChange}
                            required
                            style={styles.input}
                        />

                        <button type="submit" style={styles.button}>
                            Update Blog
                        </button>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminEditBlog;

/* ================= STYLES ================= */
const styles = {
    page: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
    },

    card: {
        width: "100%",
        maxWidth: "500px",
        backgroundColor: "#ffffff",
        padding: "35px",
        borderRadius: "12px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    },

    heading: {
        textAlign: "center",
        marginBottom: "25px",
        color: "#2563eb",
    },

    form: {
        display: "flex",
        flexDirection: "column",
        gap: "15px",
    },

    input: {
        padding: "12px",
        fontSize: "15px",
        borderRadius: "6px",
        border: "1px solid #d1d5db",
    },

    textarea: {
        padding: "12px",
        fontSize: "15px",
        borderRadius: "6px",
        border: "1px solid #d1d5db",
        resize: "none",
    },

    button: {
        marginTop: "10px",
        padding: "12px",
        fontSize: "16px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
    },
};
