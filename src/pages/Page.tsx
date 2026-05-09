import HeroSection from "../Components/HeroSection";
import { Particles } from "../Components/ui/particles";
import { useEffect, useState } from "react";
import useTheme from "../hooks/useTheme";
import Skills from "../Components/Skills";
import WorkExp from "../Components/WorkExp";
import Projects from "../Components/Projects";
import Contact from "../Components/Contact";
import Certificates from "../Components/certificates/Certificates";

export default function Page() {
  const [color, setColor] = useState<string>("#000000");
  const { theme } = useTheme();
  useEffect(() => {
    setColor(theme === "dark" ? "#ffffff" : "#000000");
  }, [theme]);

  return (
    <div className="w-full min-h-screen flex flex-row justify-center overflow-hidden relative ">
      <div className=" flex flex-col space-y-1 w-full max-w-[400px] sm:min-w-[400px] sm:max-w-[600px] py-12 px-3 xs:px-6 items-center justify-center">
        <HeroSection />
        <Skills />
        <WorkExp />
        <Projects />
        <Certificates />
        <Contact />
      </div>
      <Particles
        className="absolute inset-0 z-10"
        quantity={200}
        ease={80}
        color={color}
        refresh
      />
    </div>
  );
}
