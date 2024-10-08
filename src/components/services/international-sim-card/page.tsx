import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import GetStarted from '@/components/services/credit-card/GetStarted';
import Services from '@/components/services/common/Services';
import Review from '@/components/services/common/Review';
import WhyUsSimCard from './WhyUsSimCard';
import HowItWorks from './HowItWorks';
import OurPartners from './OurPartners';
import FAQ from '@/components/home/FAQ';

const page = () => {
  return (
    <div>
      <Nav>
      <div className='home-page'>
          <Banner title={<>International Sim Cards</>}
            description={<>This tool is to explore sim cards which can be used internationally without interruption.</>}
            imageSrc="/services/international-sim.svg"
          />
          <History 
                heading="Choose the Best SIM Card for Your "
                highlight="Global Studies"
                description1="Traveling abroad? Stay connected with our most affordable and reliable international SIM cards designed specifically for Indian students planning to study abroad. We offer a range of options to suit needs of every student. Enjoy seamless communication, internet access, and affordable rates across the globe through EpiCred"
                description2=" "
            />
          <WhyUsSimCard/>
          <HowItWorks/>
          <OurPartners/>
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

