'use client'

import React, { useRef } from 'react'
import Loan_Comparison from './bank-Loan_Comparison'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import ToolBanner from '@/components/common/ToolBanner'
import TabsCard from '@/components/common/TabsCard'
import OurTools from '@/components/common/OurTools'
import OurServices from '@/components/common/OurServices'
import FaqPage from './Faq'
import KeyParameters from '../KeyParameters'
import HowToApply from './HowToApply'
import TopBanks from './TopBanks'
import ChooseBank from './ChooseBank'
import AuthorName from '@/components/common/AuthorName'

export default function page() {
  const internationalSectionRef = useRef<HTMLDivElement>(null);

  const tabItems = [
    { label: 'Key Parameters We Compare ', content: <KeyParameters /> },
    { label: 'How to Use Bank Comparison Tool', content: <HowToApply /> },
    { label: 'Top Banks You Can Compare', content: <TopBanks /> },
    { label: 'Right Bank for You', content: <ChooseBank /> },
  ];
  return (
    <div>
      <Nav>
        <div className='home-page'>
          <ToolBanner
            title="Bank Comparison Tool"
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
    </div>
  )
}
