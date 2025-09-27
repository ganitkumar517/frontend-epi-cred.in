'use client'

import React, { useRef } from 'react'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import CompareTable from '@/components/compare-loan-offers/CompareTable'
import ToolBanner from '@/components/common/ToolBanner'
import TabsCard from '../common/TabsCard'
import OurTools from '../common/OurTools'
import OurServices from '../common/OurServices'
import FaqPage from './Faq'
import WhyCompare from './WhyCompare'
import WhatMakes from './WhatMakes'
import HowEpicred from './HowEpicred'
import AuthorName from '../common/AuthorName'



const Page = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "EpiCred",
      "item": "https://epicred.in/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Education Loan",
      "item": "https://epicred.in/education-loan"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": " Compare Education Loan Offer"
    }]




  }
  const internationalSectionRef = useRef<HTMLDivElement>(null);
  const tabItems = [
    { label: 'Why Should You Compare Education Loan Offers', content: <WhyCompare /> },
    { label: 'What Make a Good Education Loan offer', content: <WhatMakes /> },
    { label: 'How Epicred’s Compare Loan Offers Tools Helps', content: <HowEpicred /> },
  ];

  return (
    <div>
      <Nav>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <ToolBanner
          title="Compare Loan Offer"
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
          showStudentLoan={true}
        />
        <div ref={internationalSectionRef}>

          <CompareTable />
        </div>
        <div className='lg:px-20 md:px-10 px-4 mt-12'>
          <TabsCard tabs={tabItems} />
        </div>

        <OurTools />
        <OurServices />
        <FaqPage />
        <AuthorName authorId='Abhishek-Rawat-1' />

        <Footer />
      </Nav>
    </div>
  )
}

export default Page
