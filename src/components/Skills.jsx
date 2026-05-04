import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython } from "react-icons/fa";
import { SiTailwindcss, SiMysql, SiDjango } from "react-icons/si";
const skills = [
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "React", icon: <FaReact /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "Python", icon: <FaPython /> },
  { name: "Django", icon: <SiDjango /> },
];

const Skills = () => {
  return (
    <div id="skills" className="bg-black text-white py-20 px-10">
      
      <h1 className="text-4xl font-bold text-center mb-12">
        My Skills
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center bg-gray-900 p-6 rounded-xl hover:scale-105 transition hover:shadow-[0_0_20px_#a855f7]"
          >
            <div className="text-4xl text-purple-400 mb-3">
              {skill.icon}
            </div>
            <p className="text-lg">{skill.name}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Skills;