import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./components/About";
import Services from "./components/Services";
import Collection from "./components/Collection";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer"

function App() {
  return (
    <>
     <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/our-story" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/testimonials" element={<Testimonials />} />
      <Route path="/contact" element={<Contact />} />
    
    </Routes>

   
    </>
  );
}

export default App;