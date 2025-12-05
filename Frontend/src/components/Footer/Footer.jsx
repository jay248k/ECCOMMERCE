import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

        {/* Left Section */}
        <div>
          <h2 className="text-lg font-semibold tracking-wide">ECOMMERCE</h2>
          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            Ecommerce is a free UI Kit from FigmaShop.
            <br /> You can use it for your personal and commercial projects.
          </p>

          {/* Subscribe Input */}
          <div className="flex items-center bg-white rounded-full mt-5 pr-1">
            <input
              type="email"
              placeholder="Type your email address"
              className="flex-1 px-4 py-2 rounded-full text-black text-sm outline-none"
            />
            <button className="bg-black text-white text-sm px-5 py-2 rounded-full">
              Submit
            </button>
          </div>
        </div>

        {/* Popular */}
        <div>
          <h3 className="font-semibold mb-4 tracking-wide">POPULAR</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Shoes</li>
            <li>Jackets</li>
            <li>Hats</li>
            <li>All Products</li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="font-semibold mb-4 tracking-wide">HELP</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>All Categories</li>
            <li>Special Promo</li>
            <li>Your Orders</li>
            <li>Help</li>
          </ul>
        </div>

        {/* Other */}
        <div>
          <h3 className="font-semibold mb-4 tracking-wide">OTHER</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Tracking Packages</li>
            <li>FAQ</li>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
