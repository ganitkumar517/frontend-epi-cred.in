'use client'
import React, { useState } from 'react'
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
import NeedLoan from './NeedLoan';
import ExpensesCover from './ExpensesCover';
import TypeLoan from './TypesLoan';
import ComparisonLoan from './ComparisonLoan';
import StudentLoanIndia from './StudentLoanIndia';
import DocumentStudent from './DocumentStudent';
import ImportantTerm from './ImportantTerms';
import BestEducationLoan from './BestEducationLoan';
import CountryCard from '../abroad-loan/Country';
import BankLenders from '@/components/ad-page/BankLenders';
import OurServices from '../abroad-loan/OurServices';
import FaqPage from './Faq';
import DomesticEducationServiceForm from '@/components/common/forms/services/DomesticEducationLoanForm';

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


  const breadcrumbSchema = {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "EpiCred",
      "item": "https://epicred.in/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Education Loan",
      "item": "https://epicred.in/education-loan"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": " Domestic Education Loan"
    }]
  }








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
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          />
          <ServiceBanner
            title=" Education Loan In India"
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
            absoluteImageWidth={700}
            absoluteImageHeight={500}
            onButton1Click={() => router.push('/education-loan-eligibility-checker')}
            onButton2Click={() => null}
            showStudentLoan={true}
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
            heading="  "
            highlight=""
            description1=""
            description2="The cost of education is increasing rapidly, and if you want to pursue higher education, you will have to spend a lot. This is why most of the students take education loans to ease the burden. Most aspiring students in India take out loans to fulfill their academic ambitions. If you are also an aspiring student looking to take a loan in India, there are many things that need to be considered. In this blog, I am going to talk about everything you need to know about taking an education loan in India.   "
          />
          <NeedLoan />
          <ExpensesCover />
          <TypeLoan />
          <ComparisonLoan />
          <StudentLoanIndia />
          <DocumentStudent />

          <History
            heading=" Who Is A   "
            highlight="Co-applicant?"
            description1=""
            description2="Let’s break this down in simple words. A co-applicant, in the context of an education loan, is an individual who signs the loan document along with the main borrower, most commonly the student. He or she is responsible jointly for loan repayment and is bound legally to repay the loan in case the main borrower defaults."
          />
          <ImportantTerm />
          <BestEducationLoan />
          <WhyChooseDomestic />
          <BankLenders />
          <OurServices />
          <CountryCard />
          <ReadyApply />
          {/* <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Domestic Education Loan!" isLoading={isLoading} /> */}
          <div id='form' className='pt-16'>
            <DomesticEducationServiceForm onClickName='apply now button' />
          </div>
          <FaqPage />
        </div>
        <Footer />
      </Nav>
    </div>
  )
}

export default page


