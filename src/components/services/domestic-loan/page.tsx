'use client'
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
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import Services from '../common/Services';

interface FormValues {
  name: string;
  email: string;
  countryCode: string;
  number: string;
}

const page = () => {
  const [applyService, { isLoading }] = useApplyServicesMutation();

  const handleSubmitToggle = (values: FormValues) => {
    applyService({ ...values, service: 'domestic-education-loan', number: values.countryCode + values.number })
      .unwrap()
      .then(res => {
      
        toast.success('Domestic Education Loan service apply successfully!', {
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
          <Banner />
          <History
            heading="What We  "
            highlight="Do?"
            description1="Bringing Global Education Within Reach"
            description2="At Epicred, we are committed to helping students finance their education in India through our comprehensive marketplace for Domestic Education Loans. With multiple options available, you can find the perfect loan to cover your tuition, living expenses, and other educational costs. "
          />
          <WhyChooseDomestic />
          <FeaturesDomesticLoan />
          <HowToFind />
          <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Domestic Education Loan!" isLoading={isLoading} />
          <FAQ topic='services/domestic-loan' />
          <ReadyApply />
        </div>
        <Footer />
      </Nav>
    </div>
  )
}

export default page


