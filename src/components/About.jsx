import React from "react";

const About = () => {
  return (
    <div  id="about" className="bg-black text-white py-20 px-10">
      
      <h1 className="text-4xl font-bold text-center mb-12">
        About Me
      </h1>

      <div className="max-w-4xl mx-auto text-center">
        
        <p className="text-gray-400 text-lg leading-relaxed">
          I am a passionate Full Stack Developer with a strong interest in building
          modern, responsive web applications. I enjoy solving real-world problems
          through clean and efficient code.
        </p>

        <p className="text-gray-400 text-lg mt-6 leading-relaxed">
          I have experience in React, JavaScript, python, sql.
          Currently, I am improving my skills by working on real-time projects like
          portfolio websites and web applications.
        </p>

        {/* HIGHLIGHTS */}
        <div className="flex justify-center gap-8 mt-10 flex-wrap">
          
          <div className="bg-gray-900 px-6 py-4 rounded-lg">
            <h2 className="text-purple-400 text-xl font-semibold">Frontend</h2>
            <p className="text-gray-400 text-sm">React, HTML, CSS</p>
          </div>

          <div className="bg-gray-900 px-6 py-4 rounded-lg">
            <h2 className="text-purple-400 text-xl font-semibold">Backend</h2>
            <p className="text-gray-400 text-sm">Python,Django</p>
          </div>

          <div className="bg-gray-900 px-6 py-4 rounded-lg">
            <h2 className="text-purple-400 text-xl font-semibold">Data base</h2>
            <p className="text-gray-400 text-sm">MySQL</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default About;