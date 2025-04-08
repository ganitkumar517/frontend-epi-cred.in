'use client';

import React, { useState, useRef, useEffect } from 'react';
import Nav from '@/components/common/Nav';
import Banner from './Banner';
import SliderForms from './SliderForms';
import Results from './Results';
import Footer from '@/components/common/Footer';
import Description from './Description';
import ToolBanner from '../common/ToolBanner';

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
      <Nav>
        <div className='home-page' >
          <ToolBanner
            title="EMI CALCULATOR"
            listItems={[
              "Affordable Data Plans",
              "Active Before You Fly",
              "No Hidden Roaming Charges",
              "24x7 Support Available",
            ]}
            button1Text="Calculate EMI"
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/emi.png"
            absoluteImageWidth={480}
            absoluteImageHeight={480}
          />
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
