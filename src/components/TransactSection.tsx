import "../styling/transactsection.css"
import phone from "../assets/icons/Google Pixel 5.png"
import googleplay from "../assets/icons/appstore.png"
import appstore from "../assets/icons/googleplay.png"

function TransactSection() {
    return (
        <div className="transact-section">
            <div className="left-panel">
                <img src={phone} alt="Phone" />
            </div>

            <div className="right-panel">
                <h3>Transact on the go</h3>
                <p>Stay on top of your business with our easy-to-use app</p>
                <button>Get Started</button>

                <div className="download">
                    <img src={googleplay} alt="App Store" />
                    <img src={appstore} alt="Google Play" />
                </div>
            </div>
        </div>
    );
}
export { TransactSection };