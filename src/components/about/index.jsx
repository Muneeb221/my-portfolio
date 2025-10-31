import { portfolioData } from "../../constants";

const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-slate-800/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>
        <p className="text-lg text-slate-300 leading-relaxed">
          {portfolioData.summary}
        </p>
      </div>
    </section>
  );
};

export default About;
