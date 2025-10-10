import { NavLink, useLocation } from "react-router-dom";
import TaxiTPay from "../assets/icons/tax-logo.svg";
import "../styling/Navbar.css";
import { useState, useEffect } from "react";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(prev => !prev);

    // Close when the route changes (robust when NavLink navigates)
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    // Close on Escape key
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        if (isOpen) window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen]);

    // Close dropdown when clicking a link/button inside the dropdown
    const handleDropdownClick = (e: React.MouseEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;

        // If click happened inside an <a> or <button> (or element inside them), close
        if (target.closest("a") || target.closest("button")) {
            setIsOpen(false);
        }
    };

    return (
        <nav className="navbar">
            <div className="left-side">
                <img src={TaxiTPay} alt="TaxiTPay Logo" />
                <NavLink to="/">For Individual</NavLink>
                <NavLink to="/businesses">For Businesses</NavLink>
            </div>

            <div
                className={`right-side ${isOpen ? "open" : ""}`}
                onClick={handleDropdownClick}
            >
                {/* These appear only on mobile via CSS */}
                <div className="mobile-links">
                    <NavLink to="/">For Individual</NavLink>
                    <NavLink to="/businesses">For Businesses</NavLink>
                </div>

                <NavLink to="/about">About Us</NavLink>
                <NavLink to="/contact">Contact</NavLink>
                <span>|</span>
                <NavLink to="/login">Login</NavLink>
                <button onClick={() => { /* optionally navigate */ }}>Create free account</button>
            </div>

            <div
                className={`hamburger ${isOpen ? "active" : ""}`}
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-label="Toggle navigation"
            >
                <div className="bar"></div>
                <div className="bar"></div>
                <div className="bar"></div>
            </div>
        </nav>
    );
}

export { Navbar };
