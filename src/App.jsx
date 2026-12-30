import { Routes, Route, BrowserRouter } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Index from "./Pages/Index";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Price from "./Pages/Price";
import Project from "./Pages/Project";
import Service from "./Pages/Service";
import Team from "./Pages/Team";

function App() {
  return (
    <>

    <BrowserRouter>
      <Navbar />


        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="about" element={<About />} />
          <Route path="price" element={<Price />} />
          <Route path="team" element={<Team />} />
          <Route path="project" element={<Project />} />
          <Route path="service" element={<Service />} />
          <Route path="contact" element={<Contact />} />

      
        </Routes>
            <Footer />
   </BrowserRouter>

  
    </>
  );
}

export default App;