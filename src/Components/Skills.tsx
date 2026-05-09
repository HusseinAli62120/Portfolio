import { useState } from "react";
import { Icons, officialSites } from "../utils/Values";
import SectionHeader from "./SectionHeader";
import { OrbitingCircles } from "./ui/orbiting-circles";
import { Link } from "react-router-dom";
import { BlurFade } from "./ui/blur-fade";

export default function Skills() {
  const [animationsComplete, setAnimationsComplete] = useState<boolean>(false);
  return (
    <div className=" h-full relative w-full">
      <BlurFade
        onAnimationComplete={() => {
          setAnimationsComplete(true);
        }}
        delay={animationsComplete ? 0 : 4.5}
      >
        {/* Small screens */}
        <div className="relative h-[300px] w-full flex sm:hidden flex-col items-center justify-center overflow-hidden ">
          {/* Outer circle */}
          <OrbitingCircles radius={100} iconSize={30} speed={0.5}>
            <Icons.typescript />
            <Icons.git />
            <Icons.tailwindcss />
            <Icons.flutter />
            <Icons.vite />
            <Icons.node />
            <Icons.postgresql />
            <Icons.MYSQL />
            <Icons.prisma />
            <Icons.firebase />
          </OrbitingCircles>
          {/* Inner circle */}
          <OrbitingCircles radius={50} iconSize={30} reverse speed={0.5}>
            <Icons.HTML />
            <Icons.CSS />
            <Icons.javascript />
            <Icons.react />
          </OrbitingCircles>
        </div>

        {/* Large screens */}
        <div className="sm:flex hidden mt-7 flex-col space-y-7 w-full items-center">
          <SectionHeader heading="Skills" />
          <div className=" flex flex-wrap w-full justify-center space-x-2 space-y-1">
            {Object.entries(Icons).map(([key, Icon]) => (
              <Link
                key={key}
                to={officialSites[key]}
                target="_blank"
                className="flex items-center space-x-2 px-2 py-1 border rounded-md hover:bg-primary/5 transition-all duration-200 ease-in-out"
              >
                <span className="text-xs">
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </span>
                <div className="w-5 h-5">
                  <Icon />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </BlurFade>
    </div>
  );
}
