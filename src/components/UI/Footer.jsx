import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#090a0e]  text-white py-8 mt-40">
      <div className="container mx-auto  px-6">
        {/* Contact Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Find Us Section */}
          <div className="text-center p-4 mb-3 rounded-xl hover:bg-gray-800/30 transition-all duration-300">
            <div className="flex items-center justify-center mb-2">
              <FaMapMarkerAlt className="text-2xl text-blue-400" />
            </div>
            <h3 className="text-base font-semibold mb-2">Find Us</h3>
            <p className="text-gray-300 text-sm">
              Ghaziabad
              <br />
              Delhi-NCR
            </p>
          </div>

          {/* Call Us Section */}
          <div className="text-center p-4 rounded-xl hover:bg-gray-800/30 transition-all duration-300">
            <div className="flex items-center justify-center mb-2">
              <FaPhone className="text-2xl text-blue-400" />
            </div>
            <h3 className="text-base font-semibold mb-2">Call Us</h3>
            <p className="text-gray-300 text-sm">
              Phone: +91 2345678900
              <br />
              Toll Free: 800-123-4567
            </p>
          </div>

          {/* Mail Us Section */}
          <div className="text-center p-4 rounded-xl hover:bg-gray-800/30 transition-all duration-300">
            <div className="flex items-center justify-center mb-2">
              <FaEnvelope className="text-2xl text-blue-400" />
            </div>
            <h3 className="text-base font-semibold mb-2">Mail Us</h3>
            <p className="text-gray-300 text-sm">
              info@worldatlas.com
              <br />
              support@worldatlas.com
            </p>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex justify-center space-x-6">
            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <FaFacebook className="text-2xl" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <FaTwitter className="text-2xl" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <FaInstagram className="text-2xl" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center mt-8 text-gray-400">
            <p>
              &copy; {new Date().getFullYear()} WorldAtlas. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
