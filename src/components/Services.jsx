import useOnScreen from "../hooks/useOnScreen.js"
import ServiceCard from "./ServiceCard.jsx"

function Services() {
    const [ref, isVisible] = useOnScreen()

    return (
        <div 
            className={`services ${isVisible ? "visible" : ""}`} 
            id="services" 
            ref={ref}
        >
            <h2>Services</h2>
            <div className="services-cards">
                <ServiceCard title="Web Development" description="We build fast, responsive websites using React." />
                <ServiceCard title="Mobile Development" description="We build cross-platform mobile apps with React Native." />
            </div>
        </div>
    )
}

export default Services