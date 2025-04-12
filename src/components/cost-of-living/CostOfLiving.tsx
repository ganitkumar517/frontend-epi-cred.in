'use client'

import React, { useRef } from 'react'
import Banner from './CostofLivingBanner'
import Wizard from './Wizard'
import ToolBanner from '../common/ToolBanner'

export default function CoastOfLiving() {
  const internationalSectionRef = useRef<HTMLDivElement>(null);
    return (
        <div>
           <ToolBanner
                                                         title="COST OF LIVING ABROAD"
                                                         listItems={[
                                                           "City-wise expense estimates",
                                                           "Rent, food, travel, and utility costs",
                                                           "Compare lifestyle expenses",
                                                           "Helps plan your budget smartly",
                                                         ]}
                                                         button1Text="Estimate Living Costs"
                                                          rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                                           absoluteImageClassName="xl:w-[380px] xl:h-[350px] lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] "
                                                         rightImageSrc="/refer-earn/banner-pic.png"
                                                         absoluteImageSrc="/refer-earn/living.png"
                                                         absoluteImageWidth={380}
                                                         absoluteImageHeight={380}
                                                         onButton1Click={() => {
                                                          internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                                               }}
                                                       />
             <div ref={internationalSectionRef}>
              
            <Wizard />
              </div>                                          
        </div>
    )
}
