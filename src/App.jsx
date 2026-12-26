import { useState } from "react";
import { motion } from "framer-motion";
import About from "./components/About/About";
import Blog from "./components/Blog/Blog";
import BackgroundOrbs from "./components/Layout/BackgroundOrbs";
import NavRail from "./components/Layout/NavRail";
import ProfileCard from "./components/Layout/ProfileCard";
import Projects from "./components/Projects/Projects";
import Resume from "./components/Resume/Resume";
import { DEFAULT_SECTION } from "./data/navigation";

// Section shown in the right-hand panel for each nav item id.
const SECTIONS = { about: About, projects: Projects, blog: Blog, resume: Resume };

function App() {
  const [activeSection, setActiveSection] = useState(DEFAULT_SECTION);
  const ActiveSection = SECTIONS[activeSection];

  return (
    <div className="w-full h-screen font-bodyfont text-textColor bg-black relative overflow-hidden">
      <div className="max-w-(--breakpoint-2xl) h-full mx-auto flex justify-center items-center">
        <div className="w-[85%] h-[85%] bg-transparent text-white z-50 flex justify-between items-start">
          <NavRail activeId={activeSection} onSelect={setActiveSection} />
          <div className="w-[94%] h-full bg-transparent flex items-center">
            <ProfileCard />
            <main className="w-8/12 h-[95%] bg-bodyColor">
              <div className="w-full h-[96%] overflow-y-scroll scrollbar-thin scrollbar-thumb-[#646464]">
                {/* The key remounts the wrapper, so every section fades in. */}
                <motion.div
                  key={activeSection}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <ActiveSection />
                </motion.div>
              </div>
            </main>
          </div>
        </div>
      </div>
      <BackgroundOrbs />
    </div>
  );
}

export default App;
