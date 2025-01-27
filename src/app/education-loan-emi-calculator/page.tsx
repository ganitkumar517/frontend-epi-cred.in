'use client';

import React, { useState, useRef, useEffect } from 'react';
import Nav from '@/components/common/Nav';
import Banner from './Banner';
import SliderForms from './SliderForms';
import Results from './Results';
import Footer from '@/components/common/Footer';
import Description from './Description';

const Page = () => {

  const [emiResult, setEmiResult] = useState<{
    emi: number;
    totalInterest: number;
    totalPayment: number;
    loanTenure: number;
  } | null>(null);

  useEffect(() => {
    // Scroll to the current step component when the page is rendered for the first time
    if (stepComponentRef.current) {
      const elementPosition = stepComponentRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - 120; // 100px margin from top

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, []); // Empty dependency array to run only on the first render

  const stepComponentRef = useRef<HTMLDivElement>(null);


  return (
    <div>
      <head>
        <title>Free Education Loan EMI Calculator - Accurate | EpiCred</title>
        <meta name="description" content="Calculate your Education Loan EMI for free with EpiCred. Get accurate estimates, compare top lenders, and secure the best loan in India today!" />
        <meta name="keywords" content="education loan EMI calculator, loan estimates, best education loans, EMI calculation, EpiCred" />
        <meta property="og:title" content="Free Education Loan EMI Calculator - Accurate | EpiCred" />
        <meta property="og:description" content="Calculate your Education Loan EMI for free with EpiCred. Get accurate estimates, compare top lenders, and secure the best loan in India today!" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://epicred.in/education-loan-emi-calculator" />
      </head>
      <Nav>
        <div className='home-page' >
          <Banner />
          <div className="flex lg:flex-row flex-col lg:justify-between lg:mx-20   gap-4 items-start pt-10  " ref={stepComponentRef}>
            <SliderForms setEmiResult={setEmiResult} />
            {emiResult && <Results type="emi" emiResult={emiResult} />}
          </div>
          <Description />
        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default Page;
