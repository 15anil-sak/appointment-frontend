import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AdminLayout from "./AdminLayout";

const AdminBlogForm = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!image) {
            toast.error("Please select an image");
            setLoading(false);
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("image", image); // MUST BE "image"

        try {
            await axios.post("http://localhost:5000/blogs", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            });

            toast.success("Blog created successfully 🎉");
            setTitle("");
            setDescription("");
            setImage(null);
        } catch (error) {
            console.error(error);
            toast.error("Failed to create blog");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AdminLayout>
            <div style={{
                maxWidth: '800px',
                margin: '0 auto',
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}>
                <h1 style={{
                    marginBottom: '2rem',
                    color: '#2c3e50',
                    textAlign: 'center'
                }}>
                    Create a New Blog Post 12345678
                </h1>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="title" style={{ fontWeight: 'bold', color: '#555' }}>
                            Title <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            id="title"
                            placeholder="Blog Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            style={{
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="description" style={{ fontWeight: 'bold', color: '#555' }}>
                            Description <span style={{ color: 'red' }}>*</span>
                        </label>
                        <textarea
                            id="description"
                            placeholder="Blog Content"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            rows="6"
                            style={{
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem',
                                fontFamily: 'inherit',
                                resize: 'vertical'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="image" style={{ fontWeight: 'bold', color: '#555' }}>
                            Featured Image <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="file"
                            id="image"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            required
                            style={{
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: '0.75rem 2rem',
                            backgroundColor: loading ? '#ccc' : '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            marginTop: '1rem'
                        }}
                    >
                        {loading ? 'Creating...' : 'Create Blog'}
                    </button>
                </form>
            </div>
        </AdminLayout>
    );
};

export default AdminBlogForm;
