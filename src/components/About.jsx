import useOnScreen from "../hooks/useOnScreen.js"

function About() {
    const [ref, isVisible] = useOnScreen()

    return (
        <div 
            className={`about ${isVisible ? "visible" : ""}`} 
            id="about" 
            ref={ref}
        >
            <h2>About Me</h2>
            <p>
                I'm a computer science student with a passion for building 
                things that work. I focus on web and mobile development, 
                working mainly with React and React Native, and I'm always 
                learning by building real projects rather than just 
                following tutorials.
            </p>
            <p>
                I bring attention to detail and a problem-solving mindset 
                to every project, whether it's a client's app or a 
                personal one.
            </p>
        </div>
    )
}

export default About