import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    Physio Clinic
                </Link>
                <ul className="navbar-menu">
                    <li>
                        <Link to="/" className="navbar-link">Home</Link>
                    </li>
                    <li>
                        <Link to="/services" className="navbar-link">Services</Link>
                    </li>
                    <li>
                        <Link to="/contact" className="navbar-link">Contact</Link>
                    </li>
                    <li>
                        <Link to="/blogs" className="navbar-link">Blogs</Link>
                    </li>
                    <li>
                        <Link to="/appointments" className="navbar-link">Appointments</Link>
                    </li>
                    <li>
                        <Link to="/login" className="navbar-link">Login</Link>
                    </li>
                    <li>
                        <Link to="/register" className="navbar-link">Register</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;