import { NavLink } from "react-router-dom";
import TaxiTPay from "../assets/icons/tax-logo.svg";
import "../styling/Navbar.css";
import { useState } from "react";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="navbar">
            <div className="left-side">
                <img src={TaxiTPay} alt="TaxiTPay Logo" />
                <NavLink to="/">For Individual</NavLink>
                <NavLink to="/businesses">For Businesses</NavLink>
            </div>

            <div className={`right-side ${isOpen ? "open" : ""}`}>
                {/* ✅ These two show up in dropdown for mobile */}
                <div className="mobile-links">
                    <NavLink to="/">For Individual</NavLink>
                    <NavLink to="/businesses">For Businesses</NavLink>
                </div>

                <NavLink to="#">About Us</NavLink>
                <NavLink to="#">Contact</NavLink>
                <span>|</span>
                <NavLink to="#">Login</NavLink>
                <button>Create free account</button>
            </div>

            <div
                className={`hamburger ${isOpen ? "active" : ""}`}
                onClick={toggleMenu}
            >
                <div className="bar"></div>
                <div className="bar"></div>
                <div className="bar"></div>
            </div>
        </nav>
    );
}

export { Navbar };
