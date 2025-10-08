import person1 from "../assets/icons/hero1.png"
import person2 from "../assets/icons/hero2.png"
import person3 from "../assets/icons/hero3.png"



function IndividualLanding() {
    return (
        <div className="individual-landing">
            <div className="welcome-text">
                <h2>Secure & seamless <br /> online transactions</h2>
                <p>Providing you with the best online payment experience</p>
                <button>Create free account</button>
            </div>


            <div className="welcome-images hero-images">
                <div className="circle circle1">
                    <img src={person3} alt="User 1" />
                </div>
                <div className="circle circle2">
                    <img src={person2} alt="User 2" />
                </div>
                <div className="circle circle3">
                    <img src={person1} alt="User 3" />
                </div>

                {/* Decorative circles */}
                <div className="decor decor1"></div>
                <div className="decor decor2"></div>
                <div className="decor decor3"></div>
                <div className="decor decor4"></div>
            </div>
        </div>
    );
}
export { IndividualLanding };