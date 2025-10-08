import { NavLink } from "react-router-dom";
import TaxiTPay from '../assets/icons/tax-logo.svg';
import "../styling/Navbar.css"


function Navbar() {
    return (
        <nav className="navbar">
            <div className="left-side">
                <img src={TaxiTPay} alt="TaxiTPay Logo" />
                <NavLink to="/">For Individual</NavLink>
                <NavLink to="/businesses">For Businesses</NavLink>
            </div>


            <div className="right-side">
                <NavLink to="#">About Us</NavLink>
                <NavLink to="#">Contact</NavLink>
                <span>|</span>
                <NavLink to="#">Login</NavLink>
                <button>Create free account</button>
            </div>
        </nav>
    );
}
export { Navbar };