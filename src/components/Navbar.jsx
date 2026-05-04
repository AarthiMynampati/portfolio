import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed w-full top-0 left-0 bg-black text-white z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        {/* LOGO / NAME */}
        <h1 className="text-2xl font-bold text-purple-500">
          Aarthi Mynampati
        </h1>

        {/* MENU */}
      <ul className="flex gap-8 text-lg">
  <li><a href="#home" className="hover:text-purple-500">Home</a></li>
  <li><a href="#about" className="hover:text-purple-500">About</a></li>
  <li><a href="#skills" className="hover:text-purple-500">Skills</a></li>
  <li><a href="#projects" className="hover:text-purple-500">Projects</a></li>
  <li><a href="#contact" className="hover:text-purple-500">Contact</a></li>
</ul>
      </div>
    </nav>
  );
};

export default Navbar;