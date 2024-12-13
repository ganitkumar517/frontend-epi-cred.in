'use client'
import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import History from '../common/History';
import WhyUsSimCard from './WhyUsSimCard';
import HowItWorks from './HowItWorks';
import OurPartners from './OurPartners';
import Services from '../common/Services';
import Review from '../common/Review';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';

interface FormValues {
  name: string;
  email: string;
  countryCode: string;
  number: string;
}

const page = () => {
  const [applyService, { isLoading }] = useApplyServicesMutation();

  const handleSubmitToggle = (values: FormValues) => {
    applyService({ ...values, service: 'international-sim-card', number: values.countryCode + values.number })
      .unwrap()
      .then(res => {

        toast.success('credit-card service apply successfully!', {
          style: {
            marginTop: '80px'
          }
        }
        )
      })
      .catch(err => {
        toast.error(err?.data?.message, {
          style: {
            marginTop: '80px'
          }
        })
      })
  }
  return (
    <div>
      <Nav>
        <div className='home-page'>
          <Banner title={<>International Sim Cards</>}
            description={<>This tool is to explore sim cards which can be used internationally without interruption.</>}
            imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/v1/services/kxg96wscm5ewsv1esylp"
          />
          <History
            heading="Choose the Best SIM Card for Your "
            highlight="Global Studies"
            description1="Traveling abroad? Stay connected with our most affordable and reliable international SIM cards designed specifically for Indian students planning to study abroad. We offer a range of options to suit needs of every student. Enjoy seamless communication, internet access, and affordable rates across the globe through EpiCred."
            description2=" "
          />
          <WhyUsSimCard />
          <HowItWorks />
          <OurPartners />
          <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="International Sim Card!" isLoading={isLoading} />
          <Review />
          <FAQ topic='services/international-sim-card' />
        </div>
        <Footer />
      </Nav>
    </div>
  )
}

export default page

