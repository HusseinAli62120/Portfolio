import SectionHeader from "./SectionHeader";
import styles from "../App.module.css";
import { AnimatedGradientText } from "./ui/animated-gradient-text";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BlurFade } from "./ui/blur-fade";
import { projects } from "../utils/Values";
export default function Projects() {
  return (
    <BlurFade inView delay={0.4}>
      <div className="w-full flex flex-col items-center space-y-7">
        <SectionHeader heading="Projects" />
        <div className=" max-h-[450px] overflow-auto">
          <div className=" flex flex-col items-start justify-center space-y-5">
            {projects.map((project, index) => (
              <div key={index} className="flex flex-col ">
                {/* Link */}
                <Link
                  target="_blank"
                  to={project?.link?.trim() !== "" ? project?.link : "/"}
                  className={`group flex flex-row items-center ${project?.link?.trim() !== "" ? "hover:cursor-pointer" : "cursor-default"}`}
                >
                  <AnimatedGradientText
                    colorFrom="#84cc16"
                    colorTo="#10b981"
                    speed={1}
                    className="text-base sm:text-lg font-semibold"
                  >
                    {project.title}
                  </AnimatedGradientText>
                  {project?.link.trim() !== "" && (
                    <ChevronRight className=" size-4 stroke-muted-foreground transition-transform duration-300 ease-in-out hover:translate-x-0.5 group-hover:translate-x-0.5" />
                  )}
                </Link>
                {/* Description */}
                <p className={styles.sectionContent}>{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BlurFade>
  );
}
