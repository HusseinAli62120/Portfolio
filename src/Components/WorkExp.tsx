import SectionHeader from "./SectionHeader";
import { Timeline, TimelineItem, TimelineConnectItem } from "./ui/timeline";
import styles from "../App.module.css";
import { BlurFade } from "./ui/blur-fade";
import { useState } from "react";
import { work } from "../utils/Values";
export default function WorkExp() {
  // States
  const [animationsComplete, setAnimationsComplete] = useState<boolean>(false);

  return (
    <BlurFade
      onAnimationComplete={() => {
        setAnimationsComplete(true);
      }}
      delay={animationsComplete ? 0 : 5}
    >
      <div className="w-full mt-7 flex flex-col items-center space-y-5">
        <SectionHeader heading="Experience" />

        <Timeline>
          {work.map((item, index) => (
            <TimelineItem key={index} className="flex flex-row gap-4">
              {/* Connection dot */}
              <TimelineConnectItem>
                <div className="w-3 h-3 rounded-full bg-primary mt-1.5" />
              </TimelineConnectItem>
              {/* Content */}
              <div className="flex flex-col pb-6">
                <h6 className={styles.sectionHeading}>{item.title}</h6>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {item.company} • {item.duration}
                </p>
                <p className="text-sm mt-2 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </BlurFade>
  );
}
