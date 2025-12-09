
// import React from 'react';
// import { NavLink } from 'react-router-dom';
// import { LuFeather, LuMenu } from 'react-icons/lu';
// import Logo from "../assets/vastu.png";

// const Navbar = () => {
//   const navItems = [
//     { name: 'Home', path: '/' },
//     { name: 'Gallery', path: '/gallery' },
//     { name: 'About', path: '/about' },
//     { name: 'Service', path: '/service' },
//     { name: 'Contact', path: '/contact' },
//   ];

//   return (
//     // Background: Creamy off-white (bg-gray-50) | Shadow: subtle
//     <nav className="fixed w-full z-50 bg-gray-50 bg-opacity-95 shadow-md">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        
//         {/* Logo - Dark Text, Gold Icon */}
//         <NavLink to="/" className="flex items-center space-x-2 text-xl md:text-2xl font-bold text-gray-800">
//           {/* <LuFeather className="text-yellow-600 w-7 h-7" /> */}
//           <img src={Logo} alt="Logo" className="w-7 h-7 rounded-2xl" />
//           <span className="font-serif">Vastu by Yogis</span>
//         </NavLink>

//         {/* Navigation Links */}
//         <div className="hidden md:flex space-x-6 lg:space-x-10 items-center">
//           {navItems.map((item) => (
//             <NavLink
//               key={item.name}
//               to={item.path}
//               className={({ isActive }) => 
//                 // Links: Gray text, hover Green, Active Gold
//                 `text-gray-700 hover:text-green-700 transition duration-150 text-base lg:text-lg font-medium ${
//                   isActive ? 'border-b-2 border-yellow-600 font-semibold text-yellow-600' : ''
//                 }`
//               }
//             >
//               {item.name}
//             </NavLink>
//           ))}
          
//           {/* CTA Button: Gold Background, Dark Text */}
//           <NavLink
//             to="/about#contact"
//             className="ml-4 lg:ml-6 px-5 py-2.5 bg-yellow-600 text-gray-900 font-bold rounded-full hover:bg-yellow-700 transition duration-150 shadow-md uppercase text-sm tracking-wider"
//           >
//             Get in Touch
//           </NavLink>
//         </div>

//         {/* Mobile menu button */}
//         <button className="md:hidden text-gray-800">
//             <LuMenu className="w-6 h-6" />
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LuMenu, LuX } from 'react-icons/lu';
import Logo from "../assets/vastu.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Service', path: '/service' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-gray-50 bg-opacity-95 shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        
        {/* Logo */}
        <NavLink to="/" className="flex items-center space-x-2 text-xl md:text-2xl font-bold text-gray-800">
          <img src={Logo} alt="Logo" className="w-7 h-7 rounded-2xl" />
          <span className="font-serif">Vastu by Yogis</span>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 lg:space-x-10 items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `text-gray-700 hover:text-green-700 transition duration-150 text-base lg:text-lg font-medium ${
                  isActive ? 'border-b-2 border-yellow-600 font-semibold text-yellow-600' : ''
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <NavLink
            to="/about#contact"
            className="ml-4 lg:ml-6 px-5 py-2.5 bg-yellow-600 text-gray-900 font-bold rounded-full hover:bg-yellow-700 transition duration-150 shadow-md uppercase text-sm tracking-wider"
          >
            Get in Touch
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <LuX className="w-6 h-6" /> : <LuMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4 animate-slideDown">

          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-700 text-lg font-medium hover:text-green-700 transition"
            >
              {item.name}
            </NavLink>
          ))}

          <NavLink
            to="/about#contact"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-center px-4 py-2.5 bg-yellow-600 text-gray-900 font-bold rounded-full hover:bg-yellow-700 transition duration-150 shadow-md uppercase text-sm"
          >
            Get in Touch
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
