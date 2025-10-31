import { Mail, MapPin, Linkedin, Github } from "lucide-react";
import { portfolioData } from "../../constants";

const HeroSection = () => {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="">
        <div className="text-center space-y-6">
          <div className="inline-block">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold">
              {portfolioData.name
                ?.split(" ")
                ?.map((n) => n[0])
                ?.join("")}
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {portfolioData.name}
          </h1>

          <p className="text-2xl md:text-3xl text-slate-300 font-light">
            {portfolioData.title}
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-slate-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {portfolioData.location}
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              {portfolioData.email}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4 pt-4">
            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-800 hover:bg-blue-600 rounded-lg transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-800 hover:bg-purple-600 rounded-lg transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${portfolioData.email}`}
              className="p-3 bg-slate-800 hover:bg-green-600 rounded-lg transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <a
            href={`mailto:${portfolioData.email}`}
            className="inline-block mt-6 px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold transition-transform text-white hover:text-white"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
