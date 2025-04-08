'use client'
import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import History from '../common/History';
import WhyUsSimCard from './WhyUsSimCard';
import HowItWorks from './HowItWorks';
import OurPartners from './OurPartners';
import Services from '../common/Services';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import ServiceBanner from '@/components/common/ServiceBanner';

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
        <ServiceBanner
            title="INTERNATIONAL SIM CARD"
            listItems={[
              "Affordable Data Plans",
              "Active Before You Fly",
              "No Hidden Roaming Charges",
              "24x7 Support Available",
            ]}
            button1Text="Check Eligibility"
            button2Text="Apply Now"
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/international.png"
            absoluteImageWidth={350}
            absoluteImageHeight={350}
          />
          <History
            heading="Choose the Best SIM Card for Your "
            highlight="Global Studies"
            description1="Stay Connected Anywhere, Anytime with Student-Friendly Plans"
            description2="Traveling abroad? Stay connected with our most affordable and reliable international SIM cards designed specifically for Indian students planning to study abroad. We offer a range of options to suit needs of every student. Enjoy seamless communication, internet access, and affordable rates across the globe through EpiCred."
          />
          <WhyUsSimCard />
          <HowItWorks />
          <OurPartners />
          <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="International Sim Card!" isLoading={isLoading} />
          <FAQ topic='services/international-sim-card' />
        </div>
        <Footer />
      </Nav>
    </div>
  )
}

export default page

