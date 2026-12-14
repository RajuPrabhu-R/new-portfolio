import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Preloader from "./components/Preloader.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import ScrollRail from "./components/ScrollRail.jsx";
import NavBar from "./components/NavBar.jsx";
import Hero from "./sections/Hero.jsx";
import ShowcaseSection from "./sections/ShowcaseSection.jsx";
import Featurescards from "./sections/Featurescards.jsx";
import ExperienceSection from "./sections/ExperienceSection.jsx";
import TechStack from "./sections/TechStack.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
  }, []);

  return (
    <div className="relative bg-[#060608] text-[#f2efe9] min-h-dvh">
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <CustomCursor />
      <ScrollProgress />
      <ScrollRail />

      <NavBar />
      <main>
        <Hero ready={preloaderDone} />
        <ShowcaseSection />
        <Featurescards />
        <ExperienceSection />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
