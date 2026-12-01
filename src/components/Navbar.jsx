
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../styles/Navbar.css";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);

    function handleLogout() {
        logout();
        setMenuOpen(false);
        navigate("/login");
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <nav className="navbar">

            {/* Logo */}
            <h1>
                <Link to="/" onClick={closeMenu}>
                    ShopSphere
                </Link>
            </h1>

            {/* Hamburger Button */}
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            {/* Navigation Menu */}
            <div className={`nav-menu ${menuOpen ? "open" : ""}`}>

                <ul>
                    <li>
                        <Link to="/" onClick={closeMenu}>Home</Link>
                    </li>

                    <li>
                        <Link to="/cart" onClick={closeMenu}>Cart</Link>
                    </li>

                    <li>
                        <Link to="/wishlist" onClick={closeMenu}>Wishlists</Link>
                    </li>

                    <li>
                        <Link to="/brand" onClick={closeMenu}>Brand</Link>
                    </li>

                    <li>
                        <Link to="/about" onClick={closeMenu}>About</Link>
                    </li>
                </ul>

                {/* Authentication */}
                <div className="nav-auth">
                    {user ? (
                        <>
                            <span>{user.email}</span>

                            <button onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={closeMenu}>
                                Login
                            </Link>

                            <Link to="/register" onClick={closeMenu}>
                                Register
                            </Link>
                        </>
                    )}
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
