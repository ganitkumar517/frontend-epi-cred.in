'use client';

import React, { useRef, useState } from 'react'
import Banner from '../../components/common/Banner';
import Nav from '@/components/common/Nav';
import SliderForms from '../../components/emi-calculator/SliderForms';
import Footer from '@/components/common/Footer';
import Results from '../../components/emi-calculator/Results';
import ToolBanner from '@/components/common/ToolBanner';


const Page = () => {
  const internationalSectionRef = useRef<HTMLDivElement>(null);
  const [emiResult, setEmiResult] = useState<{
    emi: number;
    totalInterest: number;
    totalPayment: number;
    loanTenure: number;
  } | null>(null);

  const breadcrumbSchema = {
    "@context": "https://schema.org/",

    "@type": "BreadcrumbList",

    "itemListElement": [{

      "@type": "ListItem",

      "position": 1,

      "name": "EpiCred",

      "item": "https://epicred.in/"

    }, {

      "@type": "ListItem",

      "position": 2,

      "name": "Education Loan",

      "item": "https://epicred.in/education-loan"

    }, {

      "@type": "ListItem",

      "position": 3,

      "name": "Education Loan Repayment Calculator"

    }]
  }


  return (
    <div>
      <Nav>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <head>
          <title>Loan Repayment Calculator -Plan Your EMI</title>
          <meta
            name="description"
            content="Calculate your loan repayment schedule with our easy-to-use tool. Manage your finances better with precise EMI estimates."
          />
          <meta
            property="og:title"
            content="Loan Repayment Calculator -Plan Your EMI"
          />
          <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584403/og-images/iny66wtj9iyhpknbazh7.png" />
          <meta
            property="og:description"
            content="Calculate your loan repayment schedule with our easy-to-use tool. Manage your finances better with precise EMI estimates."
          />
          <meta property="og:type" content="website" />
          <link rel="canonical" href="https://epicred.in/loan-repayment-calculator" />
        </head>
        <div className='home-page'>
          <ToolBanner
            title="Loan Repayment Calculator"
            listItems={[
              "Affordable Data Plans",
              "Active Before You Fly",
              "No Hidden Roaming Charges",
              "24x7 Support Available",
            ]}
            button1Text="Calculate Repayment"
            rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
            absoluteImageClassName="xl:w-[480px] xl:h-[300px] lg:w-[280px] lg:h-[280px] w-[150px] h-[130px] "
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/emi.png"
            absoluteImageWidth={480}
            absoluteImageHeight={480}
            onButton1Click={() => {
              internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
            }}
            showStudentLoan={true}
          />
          <div ref={internationalSectionRef} className="flex lg:flex-row flex-col lg:justify-between lg:mx-20   gap-4  items-start pt-10  ">
            <SliderForms setEmiResult={setEmiResult} />


            {emiResult && <Results type="emi" emiResult={emiResult} />}
          </div>
        </div>
        <Footer />
      </Nav>
    </div>
  )
}

export default Page
