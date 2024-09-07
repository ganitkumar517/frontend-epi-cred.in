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
            description={<>This is an EMI Calculator for the easy calculation of monthly EMIs.</>}
            width="330px"  // Adjust width
            height="330px" // Adjust height
            imageSrc="/calculator/person.svg"
          />
          <div className="flex flex-col justify-center items-center py-18 pb-32">
            <SliderForms setEmiResult={setEmiResult} buttonLabel="Calculate EMI" />
          </div>
          <div >

            {emiResult && <Results type="emi" emiResult={emiResult} />}
          </div>
        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default Page;
