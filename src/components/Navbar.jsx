import { useState } from "react"
import { FaBars, FaTimes, FaRocket } from "react-icons/fa"

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <FaRocket /> DevOrbit.
            </div>

            <div className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <FaTimes /> : <FaBars />}
            </div>

            <ul className={`navbar-links ${isOpen ? "open" : ""}`}>
                <li><a href="#services" onClick={() => setIsOpen(false)}>Services</a></li>
                <li><a href="#pricing" onClick={() => setIsOpen(false)}>Pricing</a></li>
                <li><a href="#portfolio" onClick={() => setIsOpen(false)}>Portfolio</a></li>
                <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
                <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar