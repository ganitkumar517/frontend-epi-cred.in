import React from "react";
import Banner from "./StudyAbroadBanner";
import Wizard from "./Wizard";
import ToolBanner from "../common/ToolBanner";

export default function StudyAbroad() {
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
                                            button1Text="Check Costs"
                                            rightImageSrc="/refer-earn/banner-pic.png"
                                            absoluteImageSrc="/refer-earn/study.png"
                                            absoluteImageWidth={350}
                                            absoluteImageHeight={300}
                                          />
      <Wizard />
    </div>
  );
}
