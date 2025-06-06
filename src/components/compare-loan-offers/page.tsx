'use client'

import React, { useRef } from 'react'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import CompareTable from '@/components/compare-loan-offers/CompareTable'
import ToolBanner from '@/components/common/ToolBanner'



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
        <Footer />
      </Nav>
    </div>
  )
}

export default Page
