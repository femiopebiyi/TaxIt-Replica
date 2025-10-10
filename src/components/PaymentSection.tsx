import { useEffect } from "react";
import "../styling/payment-section.css";
import userFriendly from "../assets/icons/userFriendly.svg";
import secureIcon from "../assets/icons/Security.svg";
import fastIcon from "../assets/icons/currency.svg";

function PaymentSection() {
    useEffect(() => {
        const perks = document.querySelectorAll(".perk");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target); // Trigger only once
                    }
                });
            },
            { threshold: 0.3 }
        );

        perks.forEach((perk) => observer.observe(perk));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="payment-section">
            <h2>Payment tools designed for you</h2>
            <p id="text">
                Explore payment features that provides you with every possible solution
            </p>

            <div className="perks">
                <div className="perk">
                    <img src={userFriendly} alt="User Friendly Icon" />
                    <h3>User Friendly</h3>
                    <p>Highly responsive and easy to navigate</p>
                </div>

                <div className="perk">
                    <img src={secureIcon} alt="Security Icon" />
                    <h3>Secure</h3>
                    <p>
                        Your data is secure. It is continuously monitored, audited, and stored in an
                        encrypted form.
                    </p>
                </div>

                <div className="perk">
                    <img src={fastIcon} alt="Fast Transactions Icon" />
                    <h3>Fast</h3>
                    <p>
                        Transacting takes only a few <br /> seconds — it's convenient and safe.
                    </p>
                </div>
            </div>
        </div>
    );
}

export { PaymentSection };
