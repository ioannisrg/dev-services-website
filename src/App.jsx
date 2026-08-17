import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Pricing from "./components/Pricing.jsx";
import Portfolio from "./components/Portfolio.jsx";
import "./App.css";

function App(){
  return(
    <>
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <Portfolio />
      <About />
      <Contact />
      <Footer />
    </>
  )
}
export default App