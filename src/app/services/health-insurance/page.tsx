import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import Services from '@/components/services/common/Services';
import Review from '@/components/services/common/Review';
import FAQ from '@/components/home/FAQ';
import Compare from '@/components/services/health-insurance/Compare';
import InsuranceComparisonTable from '@/components/services/health-insurance/InsuranceComparisonTable';


const page = () => {
  return (
    <div>
      <Nav>
      <div className='home-page'>
          <Banner title={<>Health Insurance</>}
            description={<>Cheap Insurance Solutions for Every Indian Student!</>}
            imageSrc="/services/insurance.svg"
          />
          <Compare/>
          <InsuranceComparisonTable/>
          
          <Services/>
          <Review/>
          <FAQ/>
          </div>
          <Footer/>
      </Nav>
    </div>
  )
}

export default page

