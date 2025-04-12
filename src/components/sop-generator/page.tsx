'use client'

import React, { useRef } from "react";
import Footer from "@/components/common/Footer";
import Nav from "@/components/common/Nav";
import Steps from "@/components/sop-generator/Steps";
import ToolBanner from "@/components/common/ToolBanner";


export default function Page() {
    const internationalSectionRef = useRef<HTMLDivElement>(null);
    return (
        <Nav>
            <ToolBanner
                       title="SOP GENERATOR"
                       listItems={[
                         "AI-powered SOP creation",
                         "Personalized and structured format",
                         "Saves time and effort",
                         "Ready-to-use drafts",
                       ]}
                       button1Text="Generate SOP"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                         absoluteImageClassName="xl:w-[500px] xl:h-[350px] lg:w-[300px] lg:h-[280px] w-[150px] h-[150px] "
                       rightImageSrc="/refer-earn/banner-pic.png"
                       absoluteImageSrc="/refer-earn/sop.png"
                       absoluteImageWidth={500}
                       absoluteImageHeight={500}
                       onButton1Click={() => {
                        internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                             }}
                     />
            <div ref={internationalSectionRef} className="block lg:flex justify-center">
                <div className="mx-auto">
                    <Steps />
                </div>
            </div>
            <Footer />
        </Nav>
    );
}
