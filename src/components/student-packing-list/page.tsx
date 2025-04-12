'use client'

import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '@/components/common/Banner'
import PackingList from '@/components/student-packing-list/PackingList'
import React, { useRef } from 'react'
import ToolBanner from '@/components/common/ToolBanner'



const Page = () => {
    const internationalSectionRef = useRef<HTMLDivElement>(null);
    return (
        <div>
            <Nav>
                <ToolBanner
                                       title="STUDENT PACKING LIST GENERATOR"
                                       listItems={[
                                         "Personalized packing checklist",
                                         "Country-specific recommendations",
                                         "Never forget essentials",
                                         "Downloadable and editable list",
                                       ]}
                                       button1Text="Generate List"
                                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                         absoluteImageClassName="xl:w-[350px] xl:h-[300px] lg:w-[220px] lg:h-[220px] w-[120px] h-[120px] "
                                       rightImageSrc="/refer-earn/banner-pic.png"
                                       absoluteImageSrc="/refer-earn/packing.png"
                                       absoluteImageWidth={350}
                                       absoluteImageHeight={300}
                                       onButton1Click={() => {
                                        internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                             }}
                                     />
                                     <div ref={internationalSectionRef}>
                                     <PackingList />
                                     </div>
                
                <Footer />
            </Nav>
        </div>
    )
}

export default Page
