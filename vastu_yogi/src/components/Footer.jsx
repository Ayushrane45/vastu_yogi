import React from 'react';
import { LuFeather } from 'react-icons/lu';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Logo from "../assets/vastu.png";
const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/about#services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    // Background: Dark Gray (gray-800) | Text: Light Gray (gray-300)
    <footer className="bg-gray-800 text-gray-300 py-12 md:py-16 mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Responsive Grid: 1 column on mobile, 2 columns on tablet, 4 columns on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 pb-8 md:pb-10 border-b border-gray-700">
          
          {/* Column 1: Brand Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4 text-white">
              {/* <LuFeather className="text-yellow-600 w-7 h-7" /> */}
              <img src={Logo} alt="Logo" className="text-yellow-600 w-7 h-7 rounded-2xl" />
              <span className="text-2xl font-bold font-serif">Vastu by Yogis</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Bringing harmony, balance, and prosperity to your home with expert Vastu guidance.
            </p>
            {/* Social Icons: Hover Gold */}
            <div className="flex space-x-5 mt-6">
              <a href="https://www.facebook.com/profile.php?id=61584377938727" className="hover:text-yellow-600 transition"><FaFacebookF className="w-5 h-5"/></a>
              <a href="#" className="hover:text-yellow-600 transition"><FaTwitter className="w-5 h-5"/></a>
              <a href="https://www.instagram.com/vastu_by_yogis_108/" className="hover:text-yellow-600 transition"><FaInstagram className="w-5 h-5"/></a>
              <a href="#" className="hover:text-yellow-600 transition"><FaLinkedinIn className="w-5 h-5"/></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h5 className="text-lg font-semibold mb-5 text-white">Quick Links</h5>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="hover:text-yellow-600 transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h5 className="text-lg font-semibold mb-5 text-white">Contact Us</h5>
            <ul className="space-y-3 text-sm">
              <li>Email: <a href="mailto:nitlhomes@gmail.com"  className="hover:text-yellow-600 transition">nitlhomes@gmail.com</a></li>
              <li>Phone: <a href="tel:+91 9999740001" className="hover:text-yellow-600 transition">+91 9999740001</a></li>
              <li className="pt-2 text-gray-400">Dehradun, Uttarakhand, India</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-xs text-gray-200">
          <p>&copy; 2025 Vastu by Yogis. All rights reserved. <a href="https://monkovatechnologies.com/"><span>https://monkovatechnologies.com</span>/</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;