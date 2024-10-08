import React from 'react'
import Banner from './Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import Services from '@/components/services/common/Services';
import Review from '@/components/services/common/Review';
import FAQ from '@/components/home/FAQ';
import HowItWorks from './HowItworks';
import ChooseLoanAbroad from './ChooseLoanAbroad';
import KeyFeatures from './Keyfeatures';
import SpecialBenefits from './SpecialBenefits';
import ReadyApply from '../common/ReadyApply';

const page = () => {
  return (
    <div>
      <Nav>
      <div className='home-page'>
         <Banner/>
          <History 
                heading="What We  "
                highlight="Do?"
                description1="We Compare, You Choose"
                description2="As an education loan marketplace, we bring you the best education loan offers from leading banks, NBFCs and international lenders. Whether you're planning to study in India or abroad, find the loan that fits your needs. "
            />
          <HowItWorks/>
          <ChooseLoanAbroad/>
          <KeyFeatures/>
          <SpecialBenefits/>
          <FAQ/>
          <ReadyApply/>
          </div>
          <Footer/>
      </Nav>
    </div>
  )
}

export default page

