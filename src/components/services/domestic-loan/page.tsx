import React from 'react'
import Banner from './Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import FAQ from '@/components/home/FAQ';
import ReadyApply from '../common/ReadyApply';
import WhyChooseDomestic from './WhyChooseDomestic';
import FeaturesDomesticLoan from './FeaturesDomesticLoan';
import HowToFind from './HowToFind';

const page = () => {
  return (
    <div>
      <Nav>
      <div className='home-page'>
         <Banner/>
          <History 
                heading="What We  "
                highlight="Do?"
                description1=""
                description2="At Epicred, we are committed to helping students finance their education in India through our comprehensive marketplace for Domestic Education Loans. With multiple options available, you can find the perfect loan to cover your tuition, living expenses, and other educational costs. "
            />
            <WhyChooseDomestic/>
            <FeaturesDomesticLoan/>
            <HowToFind/>
          <FAQ/>
          <ReadyApply/>
          </div>
          <Footer/>
      </Nav>
    </div>
  )
}

export default page


