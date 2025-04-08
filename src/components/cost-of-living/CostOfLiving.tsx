import React from 'react'
import Banner from './CostofLivingBanner'
import Wizard from './Wizard'
import ToolBanner from '../common/ToolBanner'

export default function CoastOfLiving() {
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
                                                         rightImageSrc="/refer-earn/banner-pic.png"
                                                         absoluteImageSrc="/refer-earn/living.png"
                                                         absoluteImageWidth={380}
                                                         absoluteImageHeight={380}
                                                       />
            <Wizard />
        </div>
    )
}
