import React, { useState } from "react";
import { portfolioData } from "../../constants";
import { Code, ExternalLink } from "lucide-react";
import Modal from "./modal";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  const handleOpenDetailModal = (project) => {
    setSelectedProject(project);
    setOpenModal(true);
  };
  return (
    <section id="projects" className="py-20 px-4 bg-slate-800/30">
      <div className="">
        <h2 className="text-3xl font-bold mb-12 text-center">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden hover:border-blue-500/50 transition-all group"
            >
              {/* Project Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                <Code className="w-16 h-16 text-slate-600" />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-blue-400 group-hover:text-blue-300">
                    {project.title}
                  </h3>
                </div>

                <div className="flex gap-4 text-sm text-slate-400 mb-4">
                  <span>{project.duration}</span>
                  <span>•</span>
                  <span>{project.team}</span>
                </div>

                <p className="text-slate-300 mb-4">{project.description}</p>

                <div className="space-y-2 mb-4">
                  {project.highlights.slice(0, 2).map((highlight, index) => (
                    <div key={index} className="flex gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                      <p className="text-slate-400">{highlight}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-slate-700/50 rounded-full text-xs text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => handleOpenDetailModal(project)}
                  className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-2 group bg-transparent"
                >
                  View Details
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {openModal && (
        <Modal
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
          closeModal={() => setOpenModal(false)}
        />
      )}
    </section>
  );
};

export default Projects;
