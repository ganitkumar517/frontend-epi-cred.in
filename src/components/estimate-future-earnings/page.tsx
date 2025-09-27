'use client'

import React, { useRef } from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from '../../components/common/Banner'
import InputValue from './InputValue'
import ToolBanner from '../common/ToolBanner'
import AuthorName from '../common/AuthorName'



export default function page() {
  const internationalSectionRef = useRef<HTMLDivElement>(null);
  return (
    <Nav>
      <div className='home-page'>
        <ToolBanner
          title="Estimate Future Earnings"
          listItems={[
            "Country-wise salary insights",
            "Industry-based projections",
            "Helps set realistic goals",
            "Supports financial planning",
          ]}
          button1Text="Check Earnings"
          rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
          absoluteImageClassName="xl:w-[400px] xl:h-[380px] lg:w-[220px] lg:h-[220px] w-[120px] h-[120px] "
          rightImageSrc="/refer-earn/banner-pic.png"
          absoluteImageSrc="/refer-earn/future.png"
          absoluteImageWidth={400}
          absoluteImageHeight={400}
          onButton1Click={() => {
            internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <div ref={internationalSectionRef}>

          <InputValue />
        </div>
      </div>
      <AuthorName authorId='Simran-Jakhar-4' />

      <Footer />
    </Nav>
  )
}

