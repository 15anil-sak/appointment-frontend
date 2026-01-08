import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: '#2c3e50',
            color: '#fff',
            padding: '2rem',
            marginTop: 'auto'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '2rem'
            }}>
                {/* Logo and Clinic Info */}
                <div>
                    <Link
                        to="/"
                        style={{
                            textDecoration: 'none',
                            color: 'inherit',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            marginBottom: '1rem'
                        }}
                    >
                        <img
                            src="/images/clinic_logo.webp"
                            alt="Clinic Logo"
                            style={{
                                height: '40px',
                                width: 'auto',
                                objectFit: 'contain'
                            }}
                            onError={(e) => {
                                e.target.style.display = 'none';
                            }}
                        />
                        <span style={{
                            fontSize: '1rem',
                            fontWeight: 'bold'
                        }}>
                            Teja's Physiotherapy and Pain Relief Clinic
                        </span>
                    </Link>
                    <p style={{
                        color: '#bdc3c7',
                        lineHeight: '1.6',
                        margin: 0
                    }}>
                        Dedicated to helping you recover from injury, manage pain, and improve your overall well-being.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 style={{
                        marginBottom: '1rem',
                        fontSize: '1.1rem'
                    }}>
                        Quick Links
                    </h3>
                    <ul style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem'
                    }}>
                        <li>
                            <Link
                                to="/"
                                style={{
                                    textDecoration: 'none',
                                    color: '#bdc3c7',
                                    transition: 'color 0.3s'
                                }}
                                onMouseEnter={(e) => e.target.style.color = '#fff'}
                                onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/services"
                                style={{
                                    textDecoration: 'none',
                                    color: '#bdc3c7',
                                    transition: 'color 0.3s'
                                }}
                                onMouseEnter={(e) => e.target.style.color = '#fff'}
                                onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}
                            >
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/contact"
                                style={{
                                    textDecoration: 'none',
                                    color: '#bdc3c7',
                                    transition: 'color 0.3s'
                                }}
                                onMouseEnter={(e) => e.target.style.color = '#fff'}
                                onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}
                            >
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/blogs"
                                style={{
                                    textDecoration: 'none',
                                    color: '#bdc3c7',
                                    transition: 'color 0.3s'
                                }}
                                onMouseEnter={(e) => e.target.style.color = '#fff'}
                                onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}
                            >
                                Blogs
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 style={{
                        marginBottom: '1rem',
                        fontSize: '1.1rem'
                    }}>
                        Contact Us
                    </h3>
                    <div style={{
                        color: '#bdc3c7',
                        lineHeight: '1.8'
                    }}>
                        <p style={{ margin: '0.5rem 0' }}>
                            <strong>Timings:</strong> 10 am to 9 pm
                        </p>
                        <p style={{ margin: '0.5rem 0' }}>
                            <strong>Home Visits:</strong> Available
                        </p>
                        <p style={{ margin: '0.5rem 0' }}>
                            Female and Male Therapists
                        </p>
                    </div>
                </div>

                {/* Book Appointment */}
                <div>
                    <h3 style={{
                        marginBottom: '1rem',
                        fontSize: '1.1rem'
                    }}>
                        Book Appointment
                    </h3>
                    <p style={{
                        color: '#bdc3c7',
                        marginBottom: '1rem',
                        lineHeight: '1.6'
                    }}>
                        Schedule your visit today and take the first step towards better health.
                    </p>
                    <Link to="/appointments" style={{ textDecoration: 'none' }}>
                        <button
                            style={{
                                padding: '0.75rem 1.5rem',
                                backgroundColor: '#007bff',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                fontSize: '1rem',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'background-color 0.3s'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#0056b3'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#007bff'}
                        >
                            Book Now
                        </button>
                    </Link>
                </div>
            </div>

            {/* Copyright */}
            <div style={{
                marginTop: '2rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid #34495e',
                textAlign: 'center',
                color: '#95a5a6'
            }}>
                <p style={{ margin: 0 }}>
                    © {new Date().getFullYear()} Teja's Physiotherapy and Pain Relief Clinic. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;




