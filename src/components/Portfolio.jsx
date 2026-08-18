import devorbitImage from "../assets/devorbit-screenshot.png"
import useOnScreen from "../hooks/useOnScreen.js"
import ProjectCard from "./ProjectCard.jsx"

function Portfolio() {
    const [ref, isVisible] = useOnScreen()

    return (
        <div 
            className={`portfolio ${isVisible ? "visible" : ""}`} 
            id="portfolio" 
            ref={ref}
        >
            <h2>Projects</h2>
            <div className="portfolio-cards">
                <ProjectCard 
                    title="Limassol Guide" 
                    description="A React Native tourist guide app for exploring Limassol, built with local recommendations and points of interest." 
                />
                <ProjectCard 
                    title="DevOrbit" 
                    description="This very website — a responsive landing page built with React and Vite, showcasing web development services." 
                    image={devorbitImage}
                />
            </div>
        </div>
    )
}

export default Portfolio