'use client'

import React, { useRef } from 'react'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import CompareTable from '@/components/compare-loan-offers/CompareTable'
import ToolBanner from '@/components/common/ToolBanner'



const Page = () => {
     const internationalSectionRef = useRef<HTMLDivElement>(null);
    return (
        <div>
          <Nav>
            <ToolBanner
                                                          title="COMPARE LOAN OFFER"
                                                          listItems={[
                                                            "Side-by-side lender comparison",
                                                            "Lowest interest rates & charges",
                                                            "Filter by loan amount & tenure",
                                                            "Instant eligibility check",
                                                          ]}
                                                          button1Text="Compare Now"
                                                           rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                                            absoluteImageClassName="xl:w-[320px] xl:h-[320px] lg:w-[220px] lg:h-[220px] w-[120px] h-[120px] "
                                                          rightImageSrc="/refer-earn/banner-pic.png"
                                                          absoluteImageSrc="/refer-earn/compare.png"
                                                          absoluteImageWidth={320}
                                                          absoluteImageHeight={320}
                                                          onButton1Click={() => {
                                                            internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                                                 }}
                                                        />
                                                        <div ref={internationalSectionRef}>

            <CompareTable />
                                                        </div>
            <Footer />
                </Nav>
        </div>
    )
}

export default Page
