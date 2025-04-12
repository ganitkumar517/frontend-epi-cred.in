'use client'
import React, { useState } from 'react'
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
import ServiceBanner from '@/components/common/ServiceBanner';
import { useRouter } from 'next/navigation';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';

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
        <ServiceBanner
       title="DOMESTIC EDUCATION LOAN"
       listItems={[
         "Low Interest Rates",
         "Quick Approval Process",
         "Flexible Repayment Options",
         "Covers Different Options",
       ]}
       button1Text="Check Eligibility"
       button2Text="Apply Now"
       rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
        absoluteImageClassName="xl:w-[650px] xl:h-[350px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px] "
       rightImageSrc="/refer-earn/banner-pic.png"
       absoluteImageSrc="/refer-earn/dpmestic.png"
       absoluteImageWidth = {700}
       absoluteImageHeight = {500}
      onButton1Click={() => router.push('/education-loan-eligibility-checker')}
        onButton2Click={() => setIsDialogOpen(true)}
    />

<ClaimFormDialog
        isShow={isDialogOpen}
        onClose={handleFormClose}
        prize="domestic-education-loan"
        onClickName="domestic-education-loan"
        leadBySource={
          typeof window !== 'undefined' ? window.location.href : 'fallback-url'
        }
      />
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


