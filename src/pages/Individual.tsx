import { IndividualLanding } from "../components/IndividualLanding";
import { PaymentSection } from "../components/PaymentSection";
import "../styling/Individual.css";



function Individual() {
    return (
        <div className="Individual">
            <IndividualLanding />

            <PaymentSection />
        </div>
    );
}
export { Individual };