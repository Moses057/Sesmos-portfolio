import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Domains from "./components/Domains";
import FeaturedProject from "./components/FeaturedProject";
import Projects from "./components/Projects";
import Cybersecurity from "./components/Cybersecurity";
import Networking from "./components/Networking";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Domains />
      <Domains />
      <FeaturedProject />
      <Projects />
      <Cybersecurity />
      <Networking />
      <Timeline />
      <Contact />
      <Footer />
      
    </div>
  );
}

export default App;