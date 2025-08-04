'use client';

import React, { useState, useRef, useEffect } from 'react';
import Nav from '@/components/common/Nav';
import Banner from './Banner';
import SliderForms from './SliderForms';
import Results from './Results';
import Footer from '@/components/common/Footer';
import Description from './Description';
import ToolBanner from '../common/ToolBanner';
import TabsCard from '../common/TabsCard';
import OurTools from '../common/OurTools';
import OurServices from '../common/OurServices';
import FaqPage from './Faq';
import WhatEmi from './WhatEmi';
import WhyEmi from './WhyEmi';
import Benefits from './Benefits';
import HowToCalculate from './HowToCalculate';
import Factors from './Factors';
import HowToApply from './HowToApply';
import Partners from './Partners';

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
  const internationalSectionRef = useRef<HTMLDivElement>(null);

  const mergeRefs = (...refs: any[]) => (el: any) => {
    refs.forEach((ref) => {
      if (typeof ref === 'function') {
        ref(el);
      } else if (ref) {
        ref.current = el;
      }
    });
  };

  const tabItems = [
    { label: 'What is an Education Loan EMI Calculator?', content: <WhatEmi /> },
    { label: 'Why use EpiCred’s Education Loan EMI Calculator?', content: <WhyEmi /> },
    { label: 'Benefits of an Education loan EMI Calculator', content: <Benefits /> },
    { label: 'How to Calculate the Education Loan EMI', content: <HowToCalculate /> },
    { label: 'Factors Influencing Your Monthly EMI Payments', content: <Factors /> },
    { label: 'Study Loan EMI Tips for First-Time Borrowers ', content: <HowToApply /> },
    { label: 'Our Partners', content: <Partners /> },
  ];


  return (
    <div>
      <Nav>
        <div className='home-page' >
          <ToolBanner
            title="Emi Calculator"
            listItems={[
              "Affordable Data Plans",
              "Active Before You Fly",
              "No Hidden Roaming Charges",
              "24x7 Support Available",
            ]}
            button1Text="Calculate EMI"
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
          <div
            className="flex lg:flex-row flex-col lg:justify-between lg:mx-20 gap-4 items-start pt-10"
            ref={mergeRefs(stepComponentRef, internationalSectionRef)}
          >
            <SliderForms setEmiResult={setEmiResult} />
            {emiResult && <Results type="emi" emiResult={emiResult} />}
          </div>
          <div className='lg:px-20 md:px-10 px-4 mt-12'>
            <TabsCard tabs={tabItems} />
          </div>

          <OurTools />
          <OurServices />
          <FaqPage />

        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default Page;
