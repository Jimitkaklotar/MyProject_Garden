import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <span className="material-icons text-green-600 text-4xl transform -rotate-75">eco</span>
          <span className="text-xl font-bold text-green-700">GUARDEN</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 font-medium uppercase">
          <a href="#" className="text-gray-800 hover:text-green-600">HOME</a>
          <a href="#services" className="text-gray-800 hover:text-green-600">SERVICES</a>
          <a href="#about" className="text-gray-800 hover:text-green-600">About us</a>
          <a href="#testimonials" className="text-gray-800 hover:text-green-600">TESTIMONIALS</a>
          <a href="#faq" className="text-gray-800 hover:text-green-600">FAQ’S</a>
        </nav>

        {/* Contact - Desktop Only */}
        <div className="hidden md:flex items-center space-x-2 text-green-600 font-medium">
          <span className="material-icons">call</span>
          <span><a href='#con'>+123 456 7890</a></span>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="md:hidden focus:outline-none">
          <span className="material-icons text-green-600 text-3xl">menu</span>
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center p-4  border-b">
          <div className="text-xl font-bold text-green-700">Menu</div>
          <button onClick={closeMenu} className="focus:outline-none">
            <span className="material-icons text-green-600 text-3xl">close</span>
          </button>
        </div>
        <nav className="flex flex-col p-4 space-y-4 font-medium uppercase">
          <a href="#home" onClick={closeMenu} className="text-gray-800 hover:text-green-600">HOME</a>
          <a href="#services" onClick={closeMenu} className="text-gray-800 hover:text-green-600">SERVICES</a>
          <a href="#about" onClick={closeMenu} className="text-gray-800 hover:text-green-600">About us</a>
          <a href="#testimonials" onClick={closeMenu} className="text-gray-800 hover:text-green-600">TESTIMONIALS</a>
          <a href="#faq" onClick={closeMenu} className="text-gray-800 hover:text-green-600">FAQ’S</a>
          <div className="flex items-center space-x-2 pt-4 border-t text-green-600 font-medium">
            <span className="material-icons">call</span>
            <span><a href='#con'>+123 456 7890</a></span>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
