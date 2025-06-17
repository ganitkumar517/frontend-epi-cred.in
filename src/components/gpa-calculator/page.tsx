'use client'

import Nav from "@/components/common/Nav";
import Gpa_Calculator from "@/components/gpa-calculator/Gpa_Calculator";
import Footer from "@/components/common/Footer";
import FAQ from "@/components/home/FAQ";
import ToolBanner from "@/components/common/ToolBanner";
import { useRef } from "react";



export default function Page() {
    const internationalSectionRef = useRef<HTMLDivElement>(null);
    return (
        <>
            <Nav >
                <div className="home-page">
                    <ToolBanner
                        title="GPA Calculator"
                        listItems={[
                            "Supports Multiple Grading Systems",
                            "Instant & Reliable Calculations",
                            "Easy-to-Use Interface",
                            "Ideal for Study Abroad Applications",
                        ]}
                        button1Text="Calculate Now"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        absoluteImageClassName="xl:w-[650px] xl:h-[300px] lg:w-[400px] lg:h-[300px] w-[220px] h-[180px] "
                        rightImageSrc="/refer-earn/banner-pic.png"
                        absoluteImageSrc="/refer-earn/gpa.png"
                        absoluteImageWidth={700}
                        absoluteImageHeight={700}
                        onButton1Click={() => {
                            internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                        }}
                    />
                    <div ref={internationalSectionRef}>

                        <Gpa_Calculator />
                    </div>
                    <FAQ topic="gpa-calculator" />
                </div>
                <Footer />
            </Nav>
        </>
    );
}
