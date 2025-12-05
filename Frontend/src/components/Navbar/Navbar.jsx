import { useState } from "react";
import { FiSearch, FiHeart, FiUser, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full border-b bg-white fixed top-0 left-0 z-50 shadow-sm">
      
      {/* ---- Top Small Bar (Desktop Only) ---- */}
      <div className="hidden md:flex w-full justify-between px-6 py-2 text-sm text-gray-600">
        <div className="flex space-x-6">
          <span>English</span>
          <span>Dollar</span>
        </div>

        <div className="flex space-x-6">
          <span>Tracking Package</span>
          <span>FAQ</span>
          <span>About Us</span>
          <span>Contact Us</span>
        </div>
      </div>

      {/* ---- Main Navbar ---- */}
      <div className="w-full flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-extrabold tracking-wide">ECOMMERCE</h1>

        {/* Search Box (Desktop Only) */}
        <div className="hidden md:flex items-center w-[350px] border rounded-full px-4 py-2 bg-gray-50">
          <input
            type="text"
            placeholder="Search here"
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <FiSearch className="text-gray-500 text-lg" />
        </div>

        {/* Menu Links (Desktop Only) */}
        <div className="hidden md:flex items-center space-x-8 font-medium text-gray-700">
          <div className="flex items-center space-x-1 cursor-pointer">
            <span>All Category</span>
            <span className="text-xs">▼</span>
          </div>
          <span className="cursor-pointer">Gift Cards</span>
          <span className="cursor-pointer">Special Event</span>
        </div>

        {/* Right Icons (Desktop Only) */}
        <div className="hidden md:flex items-center space-x-6 text-gray-700 text-xl">
          <FiHeart className="cursor-pointer" />
          <FiUser className="cursor-pointer" />
          <FiShoppingCart className="cursor-pointer" />
        </div>

        {/* Hamburger Menu (Mobile Only) */}
        <div
          className="md:hidden flex items-center text-2xl cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </div>
      </div>

      {/* ---- Mobile Menu ---- */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg animate-slideDown">
          <div className="flex flex-col px-4 py-6 space-y-4">

            {/* Categories Section */}
            <div className="flex flex-col space-y-2">
              <span className="font-semibold text-gray-800 text-lg hover:text-black cursor-pointer transition">
                All Category
              </span>
              <span className="font-semibold text-gray-800 text-lg hover:text-black cursor-pointer transition">
                Gift Cards
              </span>
              <span className="font-semibold text-gray-800 text-lg hover:text-black cursor-pointer transition">
                Special Event
              </span>
            </div>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
