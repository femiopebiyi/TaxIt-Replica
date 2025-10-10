import { IndividualLanding } from "../components/IndividualLanding";
import { PayBillsSection } from "../components/PayBillsSection";
import { PaymentSection } from "../components/PaymentSection";
import SendFundsSection from "../components/SendFundsSection";
import { TransactSection } from "../components/TransactSection";
import "../styling/Individual.css";
import billsRightPanel from "../assets/icons/bills-right-panel.png"; // ✅ example import


const services = [
    { title: "Pay Bills", text: "Paying your bills has never been so easy." },
    { title: "Buy Airtime & Data", text: "Never get caught with low airtime and data again!" },
    { title: "Money Transfer", text: "Transferring money is now hassle-free." },
    { title: "Pay Toll Fee", text: "Never worry about getting a toll ticket again." },
];

function Individual() {
    return (
        <div className="Individual">
            <IndividualLanding />

            <PaymentSection />

            <PayBillsSection services={services} image={billsRightPanel} />

            <TransactSection />

            <SendFundsSection />
        </div>
    );
}

export { Individual };
