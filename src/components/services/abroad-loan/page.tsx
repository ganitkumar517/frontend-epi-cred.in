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
import OurServices from './OurServices';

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
            heading="Education Loan for Abroad Studies: "
            highlight=" A Complete Guide"
            description1="We Compare, You Choose"
            description2="Studying abroad is a dream for many students, but the expense could be a deterrent. That is why they utilize education loans to study abroad. This brings down the financial stress to a certain level. But nobody knows how to utilize education loans to study abroad. 

So, in this blog, we are going to discuss in detail everything you should know about securing a study loan abroad. This will include the different types of loans available, eligibility criteria, the best banks that offer education loans, and the step-by-step application process. Adding to that, we will go through what are the documents you will be requiring in order to increase your chances of loan approval.  "
          />
          <HowItWorks />
          <ChooseLoanAbroad />
          <KeyFeatures />
          <SpecialBenefits />
          <OurServices/>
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

