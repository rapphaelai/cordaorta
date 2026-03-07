import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-cream border-b-2 border-brown-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img 
                src="https://i.imgur.com/9CEj3in.png" 
                alt="CordAorta Med Logo" 
                className="h-16 w-16 object-cover rounded-full"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="nav-link">Acasă</Link>
            <Link to="/despre-noi" className="nav-link">Despre Noi</Link>
            <Link to="/servicii" className="nav-link">Servicii</Link>
            <Link to="/blog" className="nav-link">Blog</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="vintage-button">
              Programează-te
            </a>
          </div>

          {/* Mobile Navigation Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brown-800 hover:text-brown-600"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className="block px-3 py-2 nav-link"
              onClick={() => setIsOpen(false)}
            >
              Acasă
            </Link>
            <Link
              to="/despre-noi"
              className="block px-3 py-2 nav-link"
              onClick={() => setIsOpen(false)}
            >
              Despre Noi
            </Link>
            <Link
              to="/servicii"
              className="block px-3 py-2 nav-link"
              onClick={() => setIsOpen(false)}
            >
              Servicii
            </Link>
            <Link
              to="/blog"
              className="block px-3 py-2 nav-link"
              onClick={() => setIsOpen(false)}
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 nav-link"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;