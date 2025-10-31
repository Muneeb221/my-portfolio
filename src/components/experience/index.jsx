import { portfolioData } from "../../constants";

const ExperienceComp = () => {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Experience</h2>

        <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <div>
              <h3 className="text-2xl font-bold text-blue-400">
                {portfolioData.experience.role}
              </h3>
              <p className="text-xl text-slate-300">
                {portfolioData.experience.company}
              </p>
            </div>
            <div className="text-slate-400 mt-2 md:mt-0">
              <p>{portfolioData.experience.duration}</p>
              <p>{portfolioData.experience.location}</p>
            </div>
          </div>

          <div className="space-y-3 mt-6">
            {portfolioData.experience.achievements.map((achievement, index) => (
              <div key={index} className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                <p className="text-slate-300">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceComp;
