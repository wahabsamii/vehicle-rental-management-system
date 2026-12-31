
import React from "react";
import { Link, NavLink } from "react-router-dom";
import colors from "../utils/colors";
import Logo from '../assets/images/logo.png';
import { useSelector } from "react-redux";

function Header() {
  const primary = colors.primary || "#5936E8";
  const secondary = colors.secondary || "#FF9D0A";
  const { currentUser, isAuth } = useSelector((state) => state.user);
  // console.log(currentUser);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Vehicles", path: "/vehicles" },
    { name: "Details", path: "/details" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto h-[82px] px-5 sm:px-8 lg:px-10 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0 text-black">
          <img src={Logo} width={260}/>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-[14px] transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? "font-bold text-black"
                    : "font-medium text-gray-700 hover:text-black"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-5">

          {/* Contact */}
          <a
            href="tel:+9962471680"
            className="hidden xl:flex items-center gap-3 mr-2"
          >
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center text-white"
              style={{ backgroundColor: primary }}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="currentColor"
              >
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.19 2.45.56 3.57a1 1 0 0 1-.25 1.02l-2.19 2.2Z" />
              </svg>
            </span>

            <span className="flex flex-col text-[12px] text-gray-600">
              <span>Need help?</span>
              <strong className="text-black text-[13px]">
                +996 247-1680
              </strong>
            </span>
          </a>

          {/* Login & Register */}
          {
            isAuth ? 
            <div className="flex items-center gap-2">
              <Link
              to="/login"
              className="px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:bg-red-100"
              style={{ color: primary }}
            >
              Logout
            </Link>
            
          </div> : 

          <div className="flex items-center gap-2">
            
            <Link
              to="/login"
              className="px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:bg-gray-100"
              style={{ color: primary }}
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
              style={{ backgroundColor: secondary }}
            >
              Signup
            </Link>
            
          </div>
          }
        </div>

      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden border-t border-gray-100 overflow-x-auto">
        <nav className="flex items-center justify-center gap-6 px-4 py-3 min-w-max">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-xs whitespace-nowrap ${
                  isActive
                    ? "font-bold text-black"
                    : "font-medium text-gray-600"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
