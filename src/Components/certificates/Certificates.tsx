import { useEffect, useState } from "react";
import { certificates } from "../../utils/Values";
import SectionHeader from "../SectionHeader";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "../ui/carousel";
import CertificateCard from "./CertificateCard";

import { BlurFade } from "../ui/blur-fade";

export default function Certificates() {
  // For carousel pagination numbers
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  // To update the count
  useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <BlurFade inView delay={0.4}>
      <div className=" w-full flex flex-col mt-7 items-center space-y-9">
        <SectionHeader heading="Certificates" />
        {/* For large screens we will display grid of two. */}
        <div className=" hidden sm:grid sm:grid-cols-2 gap-5 items-start ">
          {certificates.map((value, index) => {
            return <CertificateCard key={index} certificate={value} />;
          })}
        </div>

        {/* For small screen, we will display a carousel */}
        <div className="w-full flex flex-col items-center space-y-2 sm:hidden">
          <Carousel setApi={setApi}>
            <CarouselContent>
              {certificates.map((value, index) => {
                return (
                  <CarouselItem key={index}>
                    <CertificateCard certificate={value} />
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
          <div className=" text-center text-sm text-muted-foreground">
            Slide {current} of {count}
          </div>
        </div>
      </div>
    </BlurFade>
  );
}
