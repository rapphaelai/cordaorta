import React from 'react';
import { Heart, Phone, Mail, MapPin, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-brown-800 text-cream py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1">
            <div className="flex items-center mb-4">
              <Heart className="h-6 w-6" />
              <span className="ml-2 text-xl font-display">CordAorta Med</span>
            </div>
            <p className="text-brown-200 mb-4">
              Tradiție și excelență în îngrijirea sănătății inimii dumneavoastră din 2023
            </p>
            <div className="space-y-3">
              <a
                href="https://www.facebook.com/profile.php?id=100090916177941"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-cream hover:text-brown-200 transition-colors"
                aria-label="CordAorta Med pe Facebook"
              >
                <Facebook className="h-5 w-5 mr-2" />
                <span>CordAorta Med pe Facebook</span>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61568217313206"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-cream hover:text-brown-200 transition-colors"
                aria-label="Cufărul cu Emoții pe Facebook"
              >
                <Facebook className="h-5 w-5 mr-2" />
                <span>Cufărul cu Emoții pe Facebook</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-display mb-4">Link-uri Rapide</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-brown-200">Acasă</Link></li>
              <li><Link to="/despre-noi" className="hover:text-brown-200">Despre Noi</Link></li>
              <li><Link to="/servicii" className="hover:text-brown-200">Servicii</Link></li>
              <li><Link to="/blog" className="hover:text-brown-200">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-brown-200">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="text-lg font-display mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <a href="tel:0754508172" className="hover:text-brown-200">0754 508 172</a>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <a href="tel:0742040182" className="hover:text-brown-200">0742 040 182</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                <a href="mailto:cordaorta.med@gmail.com" className="hover:text-brown-200">cordaorta.med@gmail.com</a>
              </li>
              <li className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                <a 
                  href="https://maps.google.com/?q=46.1353041,21.3517677"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brown-200"
                >
                  Strada Steagului 91a, Arad 317120
                </a>
              </li>
            </ul>
          </div>

          {/* Program */}
          <div className="col-span-1">
            <h3 className="text-lg font-display mb-4">Program</h3>
            <ul className="space-y-2">
              <li>Luni: 08:00 - 20:00</li>
              <li>Marți: 08:00 - 20:00</li>
              <li>Miercuri: 08:00 - 20:00</li>
              <li>Joi: 08:00 - 20:00</li>
              <li>Vineri: 08:00 - 20:00</li>
              <li>Sâmbătă: 08:00 - 15:00</li>
              <li>Duminică: Închis</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-brown-700 mt-8 pt-8 text-center">
          <p className="text-brown-200">
            © {new Date().getFullYear()} CordAorta Med. Toate drepturile rezervate.
          </p>
          <a 
            href="https://raphai.ro" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block mt-2 hover:opacity-90 transition-opacity"
          >
            <img 
              src="https://imgur.com/zazBcQY.png" 
              alt="RaphAI Logo" 
              className="h-16 mx-auto"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;