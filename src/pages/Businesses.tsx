import BusinessLanding from "../components/business component/BusinessLanding";
import { PayBillsSection } from "../components/PayBillsSection";
import { PaymentSection } from "../components/PaymentSection";
import "../styling/business styling/business.css"
import businessRight from "../assets/icons/businessright.png"
import SendFundsSection from "../components/SendFundsSection";

const services = [
    { title: "Payment", text: "No more checks, no more envelopes and stamps, you can pay your employees anytime, anywhere" },
    { title: "Payroll", text: "End-to-end automation of payroll management for organizations, complying with Nigerian tax law and tax optimizations for the user." },
    { title: "Payslip", text: "Generates automated TaxiTPaySlip email notifications for each employee/user." },
    { title: "Reports", text: "Generates relevant reports, such as PAYE Returns for easy compliance with filing obligations." },
];

function Businesses() {
    return (
        <div className="businesses">
            <BusinessLanding />

            <PaymentSection />

            <PayBillsSection services={services} image={businessRight} /> {/* ✅ Pass data here */}

            <SendFundsSection />
        </div>
    );
}
export { Businesses };