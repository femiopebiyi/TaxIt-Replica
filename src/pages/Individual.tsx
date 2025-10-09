import { IndividualLanding } from "../components/IndividualLanding";
import { PayBillsSection } from "../components/PayBillsSection";
import { PaymentSection } from "../components/PaymentSection";
import { TransactSection } from "../components/TransactSection";
import "../styling/Individual.css";



function Individual() {
    return (
        <div className="Individual">
            <IndividualLanding />

            <PaymentSection />

            <PayBillsSection />

            <TransactSection />
        </div>
    );
}
export { Individual };