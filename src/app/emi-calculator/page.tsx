'use client';

import React, { useState, useRef } from 'react';
import Nav from '@/components/common/Nav';
import Banner from '../../components/common/Banner';
import SliderForms from './SliderForms';
import Results from './Results';
import Footer from '@/components/common/Footer';

const Page = () => {

  const [emiResult, setEmiResult] = useState<{
    emi: number;
    totalInterest: number;
    totalPayment: number;
  } | null>(null);



  return (
    <div>
      <Nav>
        <div className='home-page'>
          <Banner title={<>EMI Calculator</>}
            description={<>This is an EMI Calculator for the easy calculation of monthly EMIs</>}
            imageSrc="/calculator/person.svg"
          />
          <div className="flex lg:flex-row flex-col lg:justify-between lg:mx-20  lg:gap-4 gap-4 items-start pt-10  ">
            <SliderForms setEmiResult={setEmiResult}  />
         

            {emiResult && <Results type="emi" emiResult={emiResult} />}
          </div>
        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default Page;
