'use client'

import React, { useRef } from 'react'
import Banner from '../common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import TimeZone from './TimeZone'
import ToolBanner from '../common/ToolBanner';

const page = () => {
     const internationalSectionRef = useRef<HTMLDivElement>(null);
    return (
        <div>
            <Nav>
                <div className='home-page'>

                <ToolBanner
                                       title="TIME ZONE CONVERTER"
                                       listItems={[
                                         "Check real-time differences",
                                         "Plans calls with family easily",
                                         "Perfect for interviews & classes",
                                         "Avoid missing deadlines",
                                       ]}
                                       button1Text="Convert Time"
                                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                        absoluteImageClassName="xl:w-[350px] xl:h-[300px] lg:w-[220px] lg:h-[220px] w-[120px] h-[120px] "
                                       rightImageSrc="/refer-earn/banner-pic.png"
                                       absoluteImageSrc="/refer-earn/time.png"
                                       absoluteImageWidth={350}
                                       absoluteImageHeight={300}
                                       onButton1Click={() => {
                                        internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                             }}
                                     />
                    <div  ref={internationalSectionRef}>
                        <TimeZone />
                    </div>

                    <Footer />
                </div>
            </Nav>
        </div>
    )
}

export default page
