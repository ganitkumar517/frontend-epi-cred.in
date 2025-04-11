'use client'
import React, { useState } from 'react'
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
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import { useRouter } from 'next/navigation';

interface FormValues {
  name: string;
  email: string;
  countryCode: string;
  number: string;
}

const page = () => {
  const [applyService, { isLoading }] = useApplyServicesMutation();
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleFormClose = () => {
    setIsDialogOpen(false);
  };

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
      rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
      absoluteImageClassName="xl:w-[650px] xl:h-[350px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px] "
      rightImageSrc="/refer-earn/banner-pic.png"
      absoluteImageSrc="/refer-earn/airplane.png"
      onButton1Click={() => router.push('/loan-eligibility-checker')}
        onButton2Click={() => setIsDialogOpen(true)}
    />

<ClaimFormDialog
        isShow={isDialogOpen}
        onClose={handleFormClose}
        prize="Abroad-education-loan"
        onClickName="Abroad-education-loan"
        leadBySource={
          typeof window !== 'undefined' ? window.location.href : 'fallback-url'
        }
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

