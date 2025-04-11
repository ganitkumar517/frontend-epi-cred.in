'use client'

import React, { useRef } from 'react'
import Loan_Comparison from './bank-Loan_Comparison'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import ToolBanner from '@/components/common/ToolBanner'

export default function page() {
    const internationalSectionRef = useRef<HTMLDivElement>(null);
    return (
        <div>
            <Nav>
                <div className='home-page'>
                   <ToolBanner
                               title="BANK COMPARISON TOOL"
                               listItems={[
                                 "Compare interest rates",
                                 "Check processing fees",
                                 "View loan tenures",
                                 "Choose the top lender",
                               ]}
                               button1Text="Compare Banks"
                                rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                 absoluteImageClassName="xl:w-[380px] xl:h-[350px] lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] "
                               rightImageSrc="/refer-earn/banner-pic.png"
                               absoluteImageSrc="/refer-earn/comparison.png"
                               onButton1Click={() => {
                                internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                     }}
                               absoluteImageWidth={380}
                               absoluteImageHeight={380}
                             />
                             <div ref={internationalSectionRef}>

                    <Loan_Comparison />
                             </div>
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
