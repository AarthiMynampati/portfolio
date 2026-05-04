import React from "react";
import profile from "../assets/profile.jpg";// add your image

const Hero = () => {
  return (
    <div id="home" className="min-h-screen flex items-center justify-between px-10 bg-black text-white pt-24">

      {/* LEFT SIDE */}
      <div className="max-w-xl">
        <h1 className="text-5xl font-bold mb-4">
          Hi, I'm <span className="text-purple-500">Aarthi Mynampati</span>
        </h1>

        <h2 className="text-2xl mb-4">
          Full Stack Developer
        </h2>

        <p className="text-gray-400 mb-6">
          I create modern, responsive web applications with clean design and efficient code.
        </p>

        <div className="flex gap-4">
          <div className="flex gap-4">
  <button><a
  href="resume.pdf.pdf"
  download
  className="bg-purple-600 px-6 py-2 rounded hover:bg-purple-700 transition duration-300"
>
  Download Resume
</a>
  </button>

  <button> <a
  href="#contact"
  className="border border-purple-500 px-6 py-2 rounded hover:bg-purple-500 transition duration-300"
>
  Contact Me
</a>
  </button>
</div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex justify-center items-center">
        <img
          src={profile}
          alt="profile"
          className="w-80 h-80 rounded-full object-cover border-4 border-purple-500 shadow-[0_0_40px_#a855f7]"
        />
      </div>

    </div>
  );
};

export default Hero;