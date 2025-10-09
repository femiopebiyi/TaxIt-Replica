import "../styling/paybillssection.css";
import righpanelimg from "../assets/icons/bills-right-panel.png";
import { useState, useRef, useEffect } from "react";

const services = [
    { title: "Pay Bills", text: "Paying your bills has never been so easy." },
    { title: "Buy Airtime & Data", text: "Never get caught with low airtime and data again!" },
    { title: "Money Transfer", text: "Transferring money is now hassle-free." },
    { title: "Pay Toll Fee", text: "Never worry about getting a toll ticket again." },
];

function PayBillsSection() {
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const [indicatorPos, setIndicatorPos] = useState({ top: 0, height: 0 });
    const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const current = itemsRef.current[activeIndex];
        if (current) {
            const { offsetTop, offsetHeight } = current;
            setIndicatorPos({ top: offsetTop, height: offsetHeight });
        }
    }, [activeIndex]);

    return (
        <div className="pay-bills-section">
            <div className="leftpanel">
                {/* Static gray line */}
                <div className="line"></div>

                {/* Green moving indicator */}
                <div
                    className="indicator"
                    style={{
                        top: `${indicatorPos.top}px`,
                        height: `${indicatorPos.height}px`,
                    }}
                ></div>

                {/* Clickable items */}
                {services.map((service, index) => (
                    <div
                        key={index}
                        ref={(el) => {
                            itemsRef.current[index] = el; // ✅ assign only — no return
                        }}
                        className={`item ${activeIndex === index ? "active" : ""}`}
                        onClick={() => setActiveIndex(index)}
                    >
                        <h3>{service.title}</h3>
                        <p>{service.text}</p>
                    </div>
                ))}
            </div>

            <div className="rightpanel">
                <div className="image-wrapper">
                    <img src={righpanelimg} alt="Right Panel" />
                    <div className="circle filled"></div>
                    <div className="circle outline"></div>
                </div>
            </div>
        </div>
    );
}

export { PayBillsSection };
