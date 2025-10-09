import "../styling/sendfunctionsection.css"
import { Footer } from "./Footer";

export default function SendFundsSection() {
    return (
        <div className="sendfundssection">
            <div className="send-con">
                <h3><strong>Send funds</strong></h3>
                <h3>Remit taxes</h3>
                <h3>Buy utilities</h3>

                <button>Get Started</button>
            </div>

            <Footer />
        </div>
    );
}
