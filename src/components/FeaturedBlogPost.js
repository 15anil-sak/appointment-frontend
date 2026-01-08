import React, { useState, useEffect } from 'react';

const FeaturedBlogPost = () => {
    const [featuredBlog, setFeaturedBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFeaturedBlog = async () => {
            try {
                // Try to fetch featured blog from API
                const response = await fetch('http://localhost:5000/blogs/featured');
                if (response.ok) {
                    const data = await response.json();
                    setFeaturedBlog(data);
                } else {
                    // Fallback to default content if no featured blog exists
                    setFeaturedBlog({
                        title: 'Understanding the Benefits of Physiotherapy',
                        content: 'Physiotherapy plays a crucial role in rehabilitation, pain management, and overall physical well-being. It helps individuals recover from injuries, manage chronic conditions, and improve their mobility and strength. Our clinic is dedicated to providing personalized care to help you achieve your health goals.',
                        image: '/images/poster.jpeg',
                        imageAlt: 'A professional physiotherapist guiding a patient through rehabilitation exercises.'
                    });
                }
            } catch (err) {
                // Fallback to default content on error
                setFeaturedBlog({
                    title: 'Understanding the Benefits of Physiotherapy',
                    content: 'Physiotherapy plays a crucial role in rehabilitation, pain management, and overall physical well-being. It helps individuals recover from injuries, manage chronic conditions, and improve their mobility and strength. Our clinic is dedicated to providing personalized care to help you achieve your health goals.',
                    image: '/images/poster.jpeg',
                    imageAlt: 'A professional physiotherapist guiding a patient through rehabilitation exercises.'
                });
            } finally {
                setLoading(false);
            }
        };

        fetchFeaturedBlog();
    }, []);

    if (loading) {
        return (
            <section style={{ padding: '2rem', textAlign: 'center' }}>
                <p>Loading featured post...</p>
            </section>
        );
    }

    if (error) {
        return null;
    }

    if (!featuredBlog) {
        return null;
    }

    return (
        <section 
            style={{
                marginBottom: '2rem',
                padding: '2rem',
                backgroundColor: '#f8f9fa',
                borderRadius: '8px',
                border: '1px solid #e0e0e0'
            }}
        >
            <h2 style={{ 
                marginBottom: '1rem', 
                color: '#2c3e50',
                fontSize: '1.8rem'
            }}>
                {featuredBlog.title}
            </h2>
            <p style={{ 
                marginBottom: '1.5rem', 
                lineHeight: '1.6',
                color: '#555'
            }}>
                {featuredBlog.content}
            </p>
            {featuredBlog.image && (
                <div style={{ marginTop: '1.5rem' }}>
                    <img
                        src={featuredBlog.image}
                        alt={featuredBlog.imageAlt || featuredBlog.title}
                        style={{
                            width: '100%',
                            maxWidth: '800px',
                            height: 'auto',
                            borderRadius: '8px',
                            marginBottom: '0.5rem'
                        }}
                    />
                    {featuredBlog.imageAlt && (
                        <p style={{ 
                            fontSize: '0.9rem', 
                            color: '#666',
                            fontStyle: 'italic',
                            textAlign: 'center'
                        }}>
                            {featuredBlog.imageAlt}
                        </p>
                    )}
                </div>
            )}
        </section>
    );
};

export default FeaturedBlogPost;

