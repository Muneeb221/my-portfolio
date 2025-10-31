import { X } from "lucide-react";
import React from "react";

const Modal = ({ selectedProject, setSelectedProject, closeModal }) => {
  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={closeModal}
    >
      <div
        className="bg-slate-800 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-2xl font-bold text-blue-400">
              {selectedProject?.title}
            </h3>
            <button
              onClick={closeModal}
              className="p-2 bg-transparent text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-slate-300 mb-4">
                {selectedProject?.description}
              </p>
              <div className="flex gap-4 text-sm text-slate-400">
                <span>Role: {selectedProject?.role}</span>
                <span>•</span>
                <span>{selectedProject?.duration}</span>
                <span>•</span>
                <span>{selectedProject?.team}</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-3">Key Highlights</h4>
              <div className="space-y-3">
                {selectedProject?.highlights?.map((highlight, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                    <p className="text-slate-300">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-slate-700 rounded-lg text-blue-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
