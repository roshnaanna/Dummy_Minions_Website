import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


function App(){
  return (
    <div className="bg-white text-gray-800 font-sans">
      <div className="bg-yellow-300 text-white text-center py-2 font-semibold">
        BUY 1 GET 2 ON ALL Minions
      </div>
      <Header />
      <Hero />
      <Products />
      <About />
     <Contact />
      <Footer />
    </div>
  );
}

export default App;