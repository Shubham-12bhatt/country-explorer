import { Link } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-20 bg-[#202020] px-6 lg:px-40 py-6">
      <div className="container mx-auto ">
        <div className="flex justify-between items-center ">
          {/* Logo */}
          <Link to="/" className="text-white text-2xl font-bold">
            WorldAtlas
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className="text-white hover:text-blue-400 transition-colors duration-300"
            >
              Home
            </Link>
            <Link
              to="about"
              className="text-white hover:text-blue-400 transition-colors duration-300"
            >
              About
            </Link>
            <Link
              to="country"
              className="text-white hover:text-blue-400 transition-colors duration-300"
            >
              Country
            </Link>
            <Link
              to="contact"
              className="text-white hover:text-blue-400 transition-colors duration-300"
            >
              Contact
            </Link>
          </div>

          <button
            onClick={toggleMenu}
            className="md:hidden text-white p-2 focus:outline-none"
          >
            {isMenuOpen ? (
              <IoMdClose className="h-6 w-6" />
            ) : (
              <RxHamburgerMenu className="h-6 w-6" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pt-4">
            <div
              className="px-2 pt-2 pb-3 space-y-2 bg-[#202020] mt-2 rounded-xl
              border border-gray-700"
            >
              <Link
                to="/"
                className="block px-3 py-2 text-white hover:bg-gray-800 rounded-lg
                transition-colors duration-300 "
                onClick={toggleMenu}
              >
                Home
              </Link>
              <Link
                to="about"
                className="block px-3 py-2 text-white hover:bg-gray-800 rounded-lg
                transition-colors duration-300"
                onClick={toggleMenu}
              >
                About
              </Link>
              <Link
                to="country"
                className="block px-3 py-2 text-white hover:bg-gray-800 rounded-lg
                transition-colors duration-300"
                onClick={toggleMenu}
              >
                Country
              </Link>
              <Link
                to="contact"
                className="block px-3 py-2 text-white hover:bg-gray-800 rounded-lg
                transition-colors duration-300"
                onClick={toggleMenu}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
