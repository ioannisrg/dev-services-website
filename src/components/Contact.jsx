import { FaInstagram, FaWhatsapp } from "react-icons/fa"
import useOnScreen from "../hooks/useOnScreen.js"

function Contact() {
    const [ref, isVisible] = useOnScreen()

    return (
        <div 
            className={`contact ${isVisible ? "visible" : ""}`} 
            id="contact" 
            ref={ref}
        >
            <h2>Get a Free Project Consultation</h2>
            <p>Feel free to reach out through any of these platforms.</p>
            <div className="contact-links">
                <a href="https://instagram.com/devorbit.cy" target="_blank" rel="noopener noreferrer">
                    <FaInstagram /> Instagram
                </a>
                <a href="https://wa.me/+306982983680" target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp /> WhatsApp
                </a>
            </div>
        </div>
    )
}

export default Contact