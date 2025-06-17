'use client';
import React, { useState } from 'react';
import Banner from './Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import Services from '@/components/services/common/Services';
import HowItWorks from './HowItworks';
import KeyFeatures from './Keyfeatures';
import SpecialBenefits from './SpecialBenefits';
import ReadyApply from '../common/ReadyApply';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import ServiceBanner from '@/components/common/ServiceBanner';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import { useRouter } from 'next/navigation';
import OurServices from './OurServices';
import StudyAbroadTabs from './StudyAbroadTabs';
import BankLenders from '@/components/ad-page/BankLenders';
import CountryCard from './Country';
import Advantage from './Advantage';
import FaqPage from './Faq';
import CustomIcon from '../../../../public/services/forex.png'

interface FormValues {
  name: string;
  email: string;
  countryCode: string;
  number: string;
}

const Page = () => {
  const [applyService, { isLoading }] = useApplyServicesMutation();
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const breadcrumbSchema = {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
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
        "name": "Abroad Education Loan"
      }
    ]
  };

  const handleFormClose = () => {
    setIsDialogOpen(false);
  };

  const handleSubmitToggle = (values: FormValues) => {
    applyService({ ...values, service: 'Abroad-loan', number: values.countryCode + values.number })
      .unwrap()
      .then((res) => {
        toast.success('Abroad Loan service apply successfully!', {
          style: {
            marginTop: '80px',
          },
        });
      })
      .catch((err) => {
        toast.error(err?.data?.message, {
          style: {
            marginTop: '80px',
          },
        });
      });
  };

  const customCard = {
    title: 'Forex Card',
    description: 'Get the best exchange rates for your international education journey.',
    imageSrc: CustomIcon,
  };


  return (
    <div>
      <Nav>
        <div className="home-page">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          />
          <ServiceBanner
            title="Abroad Education Loan"
            listItems={[
              'Zero Processing Fee',
              'Pay Tuition Fee After Visa Approval',
              'Study Gap Accepted',
              'No Requirement for Old Funds',
            ]}
            button1Text="Check Eligibility"
            button2Text="Apply Now"
            rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
            absoluteImageClassName="xl:w-[650px] xl:h-[350px] lg:w-[420px] lg:h-[270px] w-[200px] h-[150px]"
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/airplane.png"
            onButton1Click={() => router.push('/education-loan-eligibility-checker')}
            onButton2Click={() => setIsDialogOpen(true)}
            showStudentLoan={true}
          />

          <ClaimFormDialog
            isShow={isDialogOpen}
            onClose={handleFormClose}
            prize="Abroad-education-loan"
            onClickName="Abroad-education-loan"
            leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
          />
          <History
            heading=""
            highlight=" "
            description1=""
            description2="Studying abroad is a dream for many students, but the expense could be a deterrent. That is why they utilize education loans to study abroad. This brings down the financial stress to a certain level. But nobody knows how to utilize education loans to study abroad. 

             So, in this blog, we are going to discuss in detail everything you should know about securing a study loan abroad. This will include the different types of loans available, eligibility criteria, the best banks that offer education loans, and the step-by-step application process. Adding to that, we will go through what are the documents you will be requiring in order to increase your chances of loan approval. "
          />
          <HowItWorks />
          <History
            heading="Why Do You Need an Education "
            highlight="  Loan for Abroad Studies?"
            description1="The cost of international education is rising day by day. This includes fees, living expenses other miscellaneous expenses. But for the majority of students, self-funding is not an option, and relying solely on personal savings or family support may not be enough. This is where an education loan for abroad studies becomes essential. A study abroad loan helps students to pursue their academic goals without financial stress. 

"
            description2="These loans not only cover tuition fees but also living costs, health insurance, study materials, and travel. More so, it helps students build their financial independence and they focus more on their studies not stressing about working part-time to meet their living expenses. Many banks and NBFCs offer flexible repayment options that allow students to start repaying once they secure a job after graduation.  "
          />
          <Advantage />
          <div className='xl:px-24 md:px-12 px-3 mt-20'>

            <StudyAbroadTabs />
          </div>
          <KeyFeatures />
          <SpecialBenefits />
          <OurServices customCard={customCard} />
          <BankLenders />
          <CountryCard />
          <ReadyApply />
          {/* <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Abroad Education Loan!" isLoading={isLoading} /> */}
          <FaqPage />
        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default Page;