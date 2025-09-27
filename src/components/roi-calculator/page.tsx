'use client'

import React, { useRef } from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import InputValue from './InputValue'
import ToolBanner from '../common/ToolBanner'
import OurTools from '../common/OurTools'
import FaqPage from './Faq'
import TabsCard from '../common/TabsCard'
import OurServices from '../common/OurServices'
import CostSide from '../roi-calculator/CostSide'
import ReturnSide from '../roi-calculator/ReturnSide'
import Factors from '../roi-calculator/Factors'
import HowToApply from '../roi-calculator/HowToApply'
import WhatRoi from '../roi-calculator/WhatRoi'
import AuthorName from '../common/AuthorName'




export default function page() {
  const internationalSectionRef = useRef<HTMLDivElement>(null);

  const tabItems = [
    { label: 'What is ROI in Higher Education', content: <WhatRoi /> },
    { label: 'The Cost Side of ROI', content: <CostSide /> },
    { label: 'The Returns Side of ROI', content: <ReturnSide /> },
    { label: 'Factor That Affect ROI', content: <Factors /> },
    { label: 'How Epicred’s ROI Calculator Works', content: <HowToApply /> },
  ];

  return (
    <Nav>
      <div className='home-page'>
        <ToolBanner
          title="ROI Calculator"
          listItems={[
            "Predict future salary",
            "Compare tuition vs. income",
            "Find high-ROI courses",
            "Make smarter financial decisions",
          ]}
          button1Text="Calculate ROI"
          rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
          absoluteImageClassName="xl:w-[400px] xl:h-[380px] lg:w-[220px] lg:h-[220px] w-[120px] h-[120px] "
          rightImageSrc="/refer-earn/banner-pic.png"
          absoluteImageSrc="/refer-earn/roi.png"
          absoluteImageWidth={400}
          absoluteImageHeight={400}
          onButton1Click={() => {
            internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <div ref={internationalSectionRef}>

          <InputValue />
        </div>
        <div className='lg:px-20 md:px-10 px-4 mt-12'>
          <TabsCard tabs={tabItems} />
        </div>

        <OurTools />
        <OurServices />
        <FaqPage />
        <AuthorName authorId='Abhishek-Rawat-1' />

      </div>
      <Footer />
    </Nav>
  )
}

