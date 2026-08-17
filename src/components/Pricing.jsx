import useOnScreen from "../hooks/useOnScreen.js"
import PricingCard from "./PricingCard.jsx"

function Pricing() {
    const [ref, isVisible] = useOnScreen()

    return (
        <div 
            className={`pricing ${isVisible ? "visible" : ""}`} 
            id="pricing" 
            ref={ref}
        >
            <h2>Pricing</h2>
            <div className="pricing-cards">
                <PricingCard 
                    title="Web Basic" 
                    price="€249" 
                    features={["1 page website", "Responsive design", "Basic SEO setup"]} 
                />
                <PricingCard 
                    title="Web Premium" 
                    price="€349" 
                    features={["Multi-page website", "Responsive design", "Advanced SEO", "1 month support"]} 
                />
                <PricingCard
                    title = "Mobile basic"
                    price = "€349"
                    features = {["Single platform app", "Basic UI design", "1 month support"]} 
                />
                <PricingCard
                    title="Mobile Premium" 
                    price="€549" 
                    features={["iOS & Android app", "Custom UI design", "3 months support"]}
                />
            </div>
        </div>
    )
}

export default Pricing