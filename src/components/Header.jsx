import React, { useState } from "react";
import logo from "../assets/logo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="flex items-center gap-4">
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6 font-medium">
            <img
  src={logo}
  alt="Minions Logo"
  className="
    h-12 w-auto
    object-contain
    cursor-pointer
    transition
    duration-300
    hover:scale-105
    hover:drop-shadow-lg
  "
/>


            <a href="#home" className="hover:text-red-600 hover:underline">Home</a>
            <a href="#about" className="hover:text-red-600 hover:underline">About Us</a>
            <a href="#products" className="hover:text-red-600 hover:underline">All Products</a>
            <a href="#contact" className="hover:text-red-600 hover:underline">Contact Us</a>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-600 text-2xl focus:outline-none"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="md:hidden flex flex-col space-y-2 px-4 py-2 font-medium bg-white border-t border-gray-200">
          <a href="#home" className="hover:text-red-600 hover:underline">Home</a>
          <a href="#about" className="hover:text-red-600 hover:underline">About Us</a>
          <a href="#products" className="hover:text-red-600 hover:underline">All Products</a>
          <a href="#contact" className="hover:text-red-600 hover:underline">Contact Us</a>
        </nav>
      )}
    </header>
  );
}

export default Header;