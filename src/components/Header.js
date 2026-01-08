import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const token = localStorage.getItem("token");

  return (
    <header className="header">
      {/* Logo + Clinic Name */}
      <div className="logo-container">
        <img src="images/logo.jpeg" alt="Clinic Logo" className="logo-img" />
        <Link to="/" className="logo-text">Teja'S Physiotherapy And Pain Relief Clinic</Link>
      </div>

      {/* Hamburger Menu */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* Navigation */}
      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
        <Link to="/blogs" onClick={() => setMenuOpen(false)}>Blogs</Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

        {!token ? (
          <Link to="/login" className="btn" onClick={() => setMenuOpen(false)}>
            Login
          </Link>
        ) : (
          <Link to="/appointments" className="btn" onClick={() => setMenuOpen(false)}>
            Book Appointment
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Header;
