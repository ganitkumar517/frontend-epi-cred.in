'use client'


import Documents from '@/components/check-loan-eligibility/Documents'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import React, { useRef } from 'react'
import Banner from './Banner'
import Description from './Description'
import ToolBanner from '../common/ToolBanner'

const page = () => {
     const internationalSectionRef = useRef<HTMLDivElement>(null);
    
    return (
        <div>
            <Nav>
                <ToolBanner
                                              title="LOAN ELIGIBILITY CHECKER"
                                              listItems={[
                                                "Instant eligibility result",
                                                "No credit score impact",
                                                "Personalized loan suggestions",
                                                "Saves time and effort",
                                              ]}
                                              button1Text="Compare plans"
                                               rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                                absoluteImageClassName="xl:w-[320px] xl:h-[320px] lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] "
                                              rightImageSrc="/refer-earn/banner-pic.png"
                                              absoluteImageSrc="/refer-earn/eligibility.png"
                                              absoluteImageWidth={320}
                                              absoluteImageHeight={320}
                                              onButton1Click={() => {
                                                internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                                     }}
                                            />
                <div ref={internationalSectionRef} className='flex flex-col justify-center items-center'>
                    <Documents />
                    <Description />
                </div>
                <Footer />
            </Nav>

        </div>
    )
}

export default page
