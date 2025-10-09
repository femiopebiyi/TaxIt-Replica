import "../styling/footer.css"
import logo from "../assets/icons/tax-logo.svg"
import facebook from "../assets/icons/facebook.svg"
import twitter from "../assets/icons/twitter.svg"
import instagram from "../assets/icons/instagram.svg"


function Footer() {
    return (
        <div className="footer">
            <div className="left-footer">
                <img src={logo} alt="TaxiTPay Logo" />

                <div className="socials">
                    <span><img src={instagram} alt="Instagram" /></span>
                    <span><img src={facebook} alt="Facebook" /></span>
                    <span><img src={twitter} alt="Twitter" /></span>
                </div>

                <p>2015-2022 Taxaide Technologies Limited. All rights reserved</p>
            </div>



            <div className="middle-footer">
                <h3>About Us</h3>
                <p>About</p>
                <p>Legals and Privacy</p>
            </div>


            <div className="right-footer">
                <h3>Products</h3>
                <p>TBook&reg;</p>
                <p>TaxiTWithold&reg;</p>
                <p>TaxiTPayroll&reg;</p>
            </div>
        </div>
    );
}

export { Footer };