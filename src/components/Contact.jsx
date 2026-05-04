import React from "react";
import { FaEnvelope, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <div id="contact" className="bg-black text-white py-20 px-10">
      
      <h1 className="text-4xl font-bold text-center mb-12">
        Contact Me
      </h1>

      <div className="max-w-4xl mx-auto text-center">

        {/* CONTACT INFO */}
        <div className="flex flex-col md:flex-row justify-center gap-10 mb-10">

          <div className="flex items-center gap-3">
            <FaEnvelope className="text-purple-400 text-2xl" />
            <span className="text-gray-300">mynampatiaarthi@gmail.com</span>
          </div>

          <div className="flex items-center gap-3">
            <FaLinkedin className="text-purple-400 text-2xl" />
            <a
              href="https://linkedin.com/in/aarthimynampati"
              target="_blank"
              className="text-gray-300 hover:text-purple-400"
            >
              LinkedIn Profile
            </a>
          </div>

        </div>

        {/* SIMPLE FORM */}
        <form className="flex flex-col gap-4 max-w-md mx-auto">
          
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded bg-gray-900 border border-gray-700 focus:outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded bg-gray-900 border border-gray-700 focus:outline-none"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="p-3 rounded bg-gray-900 border border-gray-700 focus:outline-none"
          ></textarea>

          <button className="bg-purple-600 py-2 rounded hover:bg-purple-700 transition">
            Send Message
          </button>

        </form>

      </div>
    </div>
  );
};

export default Contact;