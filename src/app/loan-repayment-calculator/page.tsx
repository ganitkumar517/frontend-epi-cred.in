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
        <div className='home-page'>
          <Banner title={<>Loan Repayment  Calculator</>}
            description={<> Estimate monthly repayments for your student loan.</>}
            imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/sznfdyvy4vmqu0ltk9gx.svg"
          />
          <div className="flex lg:flex-row flex-col lg:justify-between lg:mx-20   gap-4  items-start pt-10  ">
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
