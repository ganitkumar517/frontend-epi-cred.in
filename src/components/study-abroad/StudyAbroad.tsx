'use client'

import React, { useRef } from "react";
import Banner from "./StudyAbroadBanner";
import Wizard from "./Wizard";
import ToolBanner from "../common/ToolBanner";

export default function StudyAbroad() {
   const internationalSectionRef = useRef<HTMLDivElement>(null);
  return (
    <div>
     <ToolBanner
                                            title="COST OF STUDY ABROAD"
                                            listItems={[
                                              "Tuition fee breakdown by country",
                                              "Pre-arrival expense planner",
                                              "Helps budget your entire journey",
                                              "Compare costs across destinations",
                                            ]}
                                            button1Text="Check Cost"
                                             rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                             absoluteImageClassName="xl:w-[350px] xl:h-[300px] lg:w-[220px] lg:h-[220px] w-[120px] h-[120px] "
                                            rightImageSrc="/refer-earn/banner-pic.png"
                                            absoluteImageSrc="/refer-earn/study.png"
                                            absoluteImageWidth={350}
                                            absoluteImageHeight={300}
                                            onButton1Click={() => {
                                              internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                                   }}
                                          />
                                          <div ref={internationalSectionRef}>
                                          <Wizard />
                                          </div>
     
    </div>
  );
}
