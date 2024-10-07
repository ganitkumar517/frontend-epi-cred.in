import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import WhyUsGic from '@/components/services/gic/WhyUsGic';
import StepGic from '@/components/services/gic/StepGic';
import GicWorking from '@/components/services/gic/GicWorking';
import FAQ from '@/components/home/FAQ';

const page = () => {
  return (
    <div>
      <Nav>
      <div className='home-page'>
          <Banner title={<>GIC (Canada)</>}
            description={<>Secure your GIC with EpiCred's expert guidance</>}
            imageSrc="/services/gic.svg"
          />
          <History 
                heading="What is "
                highlight="GIC?"
                description1="A GIC (Guaranteed Investment Certificate) is a financial instrument required by Canadian immigration authorities to prove sufficient funds for your studies. We help Indian students secure their GICs quickly and easily. Get expert advice, fast processing, and comprehensive support throughout the application process."
                description2="Apply now and start your Canadian adventure"
            />
          <WhyUsGic/>
          <StepGic/>
          <GicWorking/>
          <FAQ/>
          </div>
          <Footer/>
      </Nav>
    </div>
  )
}

export default page
