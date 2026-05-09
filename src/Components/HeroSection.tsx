import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";
import styles from "../App.module.css";
import { TypingAnimation } from "./ui/typing-animation";
import { TextAnimate } from "./ui/text-animate";
import { useState } from "react";
import { BlurFade } from "./ui/blur-fade";

export default function HeroSection() {
  const [animationsComplete, setAnimationsComplete] = useState({
    heroSubText: false,
    heroSubText2: false,
    themeIcons: false,
    heroEducationText1: false,
    heroEducationText2: false,
  });
  return (
    <div className="flex flex-col space-y-5 w-full">
      {/* Heading */}
      <div className=" flex flex-row items-center justify-between">
        <TypingAnimation
          words={["Hi, I'm Hussein"]}
          as="h1"
          className={styles.mainHeading}
        />
        {/* Theme Toggle */}
        <BlurFade
          delay={animationsComplete?.themeIcons ? 0 : 2}
          onAnimationComplete={() => {
            setAnimationsComplete({
              ...animationsComplete,
              themeIcons: true,
            });
          }}
        >
          <AnimatedThemeToggler className="cursor-pointer" />
        </BlurFade>
      </div>
      {/* Sub Heading */}
      <div>
        <div className={styles.subHeading}>
          {/* Starting line */}
          <TextAnimate
            delay={animationsComplete?.heroSubText ? 0 : 2}
            onAnimationComplete={() => {
              setAnimationsComplete({
                ...animationsComplete,
                heroSubText: true,
              });
            }}
            className=" font-bold font-serif"
          >
            Bringing ideas to life.
          </TextAnimate>
          {/* Content */}
          <TextAnimate
            delay={animationsComplete?.heroSubText2 ? 0 : 2.5}
            onAnimationComplete={() => {
              setAnimationsComplete({
                ...animationsComplete,
                heroSubText2: true,
              });
            }}
          >
            Full-Stack software engineer specialized in the development of
            modern, responsive, and user-friendly applications.
          </TextAnimate>
        </div>
      </div>
      {/* Education  */}
      <div className="flex flex-col">
        {/* Heading */}
        <div className={styles.sectionHeading}>
          <TextAnimate
            as="h4"
            delay={animationsComplete?.heroEducationText1 ? 0 : 3}
            onAnimationComplete={() => {
              setAnimationsComplete({
                ...animationsComplete,
                heroEducationText1: true,
              });
            }}
          >
            Education:
          </TextAnimate>
        </div>
        {/* Content */}
        <div className={styles.sectionContent}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1">
            <TextAnimate
              delay={animationsComplete?.heroEducationText2 ? 0 : 3.5}
              onAnimationComplete={() => {
                setAnimationsComplete({
                  ...animationsComplete,
                  heroEducationText2: true,
                });
              }}
            >
              Computer Engineering,
            </TextAnimate>
            <TextAnimate
              delay={animationsComplete?.heroEducationText2 ? 0 : 3.5}
              className="font-semibold font-serif"
            >
              University of Baghdad
            </TextAnimate>
          </div>
        </div>
      </div>
    </div>
  );
}
