'use client';

import React, { useState } from 'react'
import Banner from '../../components/common/Banner';
import Nav from '@/components/common/Nav';
import SliderForms from '../emi-calculator/SliderForms';
import Footer from '@/components/common/Footer';
import Results from '../emi-calculator/Results';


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
          <Banner title={<>Interest Calculator</>}
            description={<>This is an Interest Calculator for the easy calculation of loan interest. </>}
            imageSrc="/calculator/interest-calculator.svg"
          />
         <div className="flex lg:flex-row flex-col lg:justify-between lg:mx-20   gap-4 items-start pt-10  ">
            <SliderForms setEmiResult={setEmiResult}  />
         

            {emiResult && <Results type="interest" emiResult={emiResult} />}
          </div>
          </div>
        <Footer />
      </Nav>
    </div>
  )
}

export default Page
