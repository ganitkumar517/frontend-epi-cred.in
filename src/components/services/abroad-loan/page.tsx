'use client'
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
    applyService({ ...values, service: 'Abroad-loan', number: values.countryCode + values.number })
      .unwrap()
      .then(res => {
       
        toast.success('Abroad Loan service apply successfully!', {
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
      title="Abroad Education Loan"
      listItems={[
        "Zero Processing Fee",
        "Pay Tuition Fee After Visa Approval",
        "Study Gap Accepted",
        "No Requirement for Old Funds",
      ]}
      button1Text="Check Eligibility"
      button2Text="Apply Now"
      rightImageSrc="/refer-earn/banner-pic.png"
      absoluteImageSrc="/refer-earn/airplane.png"
    />
          <History
            heading="What We  "
            highlight="Do?"
            description1="Bringing Global Education Within Reach"
            description2="As an education loan marketplace, we bring you the best education loan offers from leading banks, NBFCs and international lenders. Whether you're planning to study in India or abroad, find the loan that fits your needs. "
          />
          <HowItWorks />
          <ChooseLoanAbroad />
          <KeyFeatures />
          <SpecialBenefits />
          <ReadyApply />
          <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Abroad Loan!" isLoading={isLoading} />
          <FAQ topic='services/abroad-loan' />
        </div>
        <Footer />
      </Nav>
    </div>
  )
}

export default page

