import businessHero from "../../assets/icons/business-hero.png"

export default function BusinessLanding() {
    return (
        <div className="business-landing">

            <div className="top-part">
                <h1>Manage payroll, compliance <br /> & HR in real time</h1>
                <p>Make income tax remittances to the state internal revenue service for your employees.</p>
                <button>Create free account</button>
            </div>

            <div className="bottom-part">
                <div className="image-wrapper">
                    <img src={businessHero} alt="Business Hero" />
                </div>
            </div>


        </div>
    );
}