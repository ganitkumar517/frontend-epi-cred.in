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
          <Banner title={<>Loan Repayment  Calculator</>}
            description={<>This is a Loan Repayment Calculator for the easy calculation of monthly EMIs. </>}
            width=""  // Adjust width
            height="" // Adjust height
            imageSrc="/calculator/repayment-calculator.svg"
          />
          <div className="flex flex-col justify-center items-center py-18 pb-32">

            <SliderForms setEmiResult={setEmiResult} buttonLabel="Calculate Now" />
          </div>
          {emiResult && <Results type="emi" emiResult={emiResult} />}
        </div>
        <Footer />
      </Nav>
    </div>
  )
}

export default Page
