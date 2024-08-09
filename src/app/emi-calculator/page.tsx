'use client';

import React, { useState, useRef } from 'react';
import Nav from '@/components/common/Nav';
import About from './Banner';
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
        <About />
        <div className="flex flex-col justify-center items-center py-18 pb-32">
          <SliderForms setEmiResult={setEmiResult}  />
        </div>
        <div >

        {emiResult && <Results emiResult={emiResult} />}
        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default Page;
