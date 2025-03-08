'use client';

import React, { useState } from 'react'
import Banner from '../../components/common/Banner';
import Nav from '@/components/common/Nav';
import SliderForms from '../education-loan-emi-calculator/SliderForms';
import Footer from '@/components/common/Footer';
import Results from '../education-loan-emi-calculator/Results';


const Page = () => {

  const [emiResult, setEmiResult] = useState<{
    emi: number;
    totalInterest: number;
    totalPayment: number;
    loanTenure: number;
  } | null>(null);




  return (
    <div>
      <Nav>
      <head>
                <title>Interest Calculator - Calculate Loan Interest Easily</title>
                <meta
                    name="description"
                    content="Use our interest calculator to estimate education loan interest. Get clarity on repayment plans and financial commitments."
                />
                <meta
                    property="og:title"
                    content="Interest Calculator - Calculate Loan Interest Easily"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/xovtj5romhv6jev7eyxj.svg"/>
                <meta
                    property="og:description"
                    content="Use our interest calculator to estimate education loan interest. Get clarity on repayment plans and financial commitments."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/interest-calculator" />
            </head>
        <div className='home-page'>
          <Banner title={<>Interest Calculator</>}
            description={<>Calculate your loan interest to understand payment terms. </>}
            imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/xovtj5romhv6jev7eyxj.svg"
          />
          <div className="flex lg:flex-row flex-col lg:justify-between lg:mx-20   gap-4 items-start pt-10  ">
            <SliderForms setEmiResult={setEmiResult} />


            {emiResult && <Results type="interest" emiResult={emiResult} />}
          </div>
        </div>
        <Footer />
      </Nav>
    </div>
  )
}

export default Page
