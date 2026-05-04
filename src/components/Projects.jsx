import React from "react";

const projects = [
  {
    title: "Portfolio Website",
    description: "Personal portfolio built using React and Tailwind CSS",
  },
  {
    title: "Car Pooling Website",
    description: "A web app for sharing rides and reducing travel cost",
  },
];

const Projects = () => {
  return (
    <div id="projects" className="bg-black text-white py-20 px-10">
      <h1 className="text-4xl font-bold text-center mb-12">
        My Projects
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-900 p-6 rounded-lg hover:scale-105 transition"
          >
            <h2 className="text-2xl text-purple-400 mb-3">
              {project.title}
            </h2>
            <p className="text-gray-400">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;