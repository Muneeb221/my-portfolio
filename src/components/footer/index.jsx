import { portfolioData } from "../../constants";

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-slate-700">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-slate-400">
          © 2025 {portfolioData.name}. Built with React & TailwindCSS.
        </p>
        <p className="text-slate-500 text-sm mt-2">
          Available for frontend development opportunities
        </p>
      </div>
    </footer>
  );
};

export default Footer;
