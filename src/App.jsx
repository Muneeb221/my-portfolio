import HeroSection from "./components/heroSection";
import About from "./components/about";
import ExperienceComp from "./components/experience";
import Projects from "./components/projects";
import Skills from "./components/skills";
import Footer from "./components/footer";
import NavBar from "./components/nav";

function App() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {/*NavBar */}
        <NavBar />

        {/* Hero section */}
        <HeroSection />

        {/* About Section */}
        <About />

        {/* Experience Section */}
        <ExperienceComp />

        {/* Projects Section */}
        <Projects />

        {/* Skills Section */}
        <Skills />

        {/* Footer */}
        <Footer />

        {/* Project Detail Modal */}
      </div>
    </>
  );
}

export default App;
