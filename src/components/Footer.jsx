import React from "react";
import { FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6">
      
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        {/* LEFT */}
        <p className="text-gray-400 text-sm">
          © 2026 Aarthi Mynamapati
        </p>

        {/* RIGHT */}
        <div className="flex gap-6 mt-4 md:mt-0">
          
          <a
            href="https://linkedin.com/in/aarthimynampati"
            target="_blank"
            className="text-gray-400 hover:text-purple-400 text-xl transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://www.instagram.com/aarthi_mynampati/"
            target="_blank"
            className="text-gray-400 hover:text-pink-400 text-xl transition"
          >
            <FaInstagram />
          </a>

        </div>

      </div>

    </footer>
  );
};

export default Footer;