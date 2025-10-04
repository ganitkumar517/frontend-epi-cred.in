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
import AbroadEducationServiceForm from '@/components/common/forms/services/AbroadEducationServiceForm';
import AuthorName from '@/components/common/AuthorName';
import StudentTestimonialsCommon from '@/components/common/StudentTestimonialsCommon';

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

  const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Why Do You Need an Education Loan for Abroad Studies?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The cost of international education is rising day by day. This includes fees, living expenses other miscellaneous expenses. But for the majority of students, self-funding is not an option, and relying solely on personal savings or family support may not be enough. This is where an education loan for abroad studies becomes essential. A study abroad loan helps students to pursue their academic goals without financial stress. These loans not only cover tuition fees but also living costs, health insurance, study materials, and travel. More so, it helps students build their financial independence and they focus more on their studies not stressing about working part-time to meet their living expenses. Many banks and NBFCs offer flexible repayment options that allow students to start repaying once they secure a job after graduation"
        }
      },
      {
        "@type": "Question",
        "name": "Where to Get the Best Education Loan for Studying Abroad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "As we have discussed all the benefits and types of loans that will help you fund your study abroad dream, now let's discuss how you can choose the best option for you. At EpiCred, we make the process of obtaining a study abroad loan completely hassle-free. We know that funding an international education can be a big task for you, and that is why we assist students in securing the most suitable loan. From comparing lenders' interest rates to knowing the eligibility criteria and repayment conditions, our professionals help you every step of the way. Adding to that, we also collaborate with reputable financial institutions that provide affordable and uncomplicated loans without stress. We are always willing to assist, regardless of whether documentation, loan approval or disbursement is needed, so that the you are left with the most important thing which is studying. Avanse Education Loan, Incred Education Loan, Credila Education Loan (By HDFC), Axis Bank Education Loan, Auxilo Education Loan, Leap Finance Education Loan, ICICI Bank Study Abroad Loan, Bank of Baroda Education Loan"
        }
      },
      {
        "@type": "Question",
        "name": "What Important Terms Do You Need to Remember While Taking an Abroad Education Loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "When you start looking for a loan to fund your studies abroad, there are certain terms that you should be aware of so that you can get the best loan according to your needs. Here is a list of the things you should keep in mind when you compare different study-abroad loan options: 1.Principal Amount: This is the actual amount of money borrowed from the lender. 2.Interest Amount: This pertains to the expense attached to a loan calculated according to the main sum plus the interest. Most of the time, the interest will not add up until the repayment window opens. 3.Rate of Interest: The interest rate can be either fixed or floating Fixed ROI: The interest rate remains constant throughout the loan tenure. Floating ROI: Here, the interest rate fluctuates based on market conditions and it ultimately affects your monthly payments 4.Moratorium Period: This is a period of time when you can take advantage of without worrying about paying anything back. Under normal circumstances, this period lasts between six months and one year after a course is finished, however, interest may still build during this time. 5.Repayment Schedule: Another thing to remember is the repayment schedule. This will outline how you will repay your education loans through a series of scheduled payments. This will always vary depending on the lender and the amount you have taken as a loan."
        }
      },
      {
        "@type": "Question",
        "name": "What does collateral mean?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Collateral is an asset you give to a lender as security for your loan for study abroad. If you fail to repay the loan, the lender can take ownership of the collateral to recover the money. Examples of collateral: Property (House, Land, or Apartment), Fixed Deposits (FDs), Gold or Jewelry, Stocks or Investments, Vehicles (Car or Bike)"
        }
      },
      {
        "@type": "Question",
        "name": "What is the process for an education loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "To get an education loan, the first step is to look for a lender. After filling out their application form and providing them with the necessary documents along with fulfilling the other preconditions, your loan will be approved and the amount will be given to you."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to get an education loan approved?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The approval process can take anywhere from a few days to a few weeks, depending on the lender and the completeness of your documentation."
        }
      },
      {
        "@type": "Question",
        "name": "Can I get an education loan for diploma or certificate courses abroad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Many lenders provide loans only for degree programs. However, some banks and NBFCs offer loans for diplomas and professional courses at recognized institutions."
        }
      },
      {
        "@type": "Question",
        "name": "Can I apply for an education loan without a co-applicant?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Some lenders offer loans without a co-applicant, but they usually require collateral or have stricter eligibility criteria."
        }
      },
      {
        "@type": "Question",
        "name": "Which bank is the best for taking education loan for abroad studies?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "There is not defined meaning of the best when it comes to taking an education loan. This completely depends on your requirements and the profile you hold. So, this will vary for every individual. However, if we talk about banks, SBI, ICICI and HDFC are popular options when it comes to taking a loan."
        }
      },
      {
        "@type": "Question",
        "name": "How much loan can I get to study abroad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The maximum amount you can get is 2cr. However, not all students get this whopping amount. If you have assets that have high value and provide as collateral plus, your academic records are really good, then yes, it is possible to get 2 cr."
        }
      },
      {
        "@type": "Question",
        "name": "Is it hard to get education loan to study abroad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Taking a loan for study abroad is indeed a complex process. There are so many options, and you need to evaluate and understand so many terms. Then, you have to arrange all the required documents, and the list is very long. This is very exhausting. But EpiCred helps students in this by taking care of everything from eligibility to loan disbursement."
        }
      },
      {
        "@type": "Question",
        "name": "Can I get a ₹25 lakhs education loan without property?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, this is possible. You can get a loan of 25 lakhs without property as well. You just need to have a co-applicant, and your academic background should be slightly better than average"
        }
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

  const studentsReviewList = [
    {
      studentPicUrl: '/home/testimonials/ramandeep.webp',
      name: 'Ramandeep Kaur',
      review: (
        <>
          EpiCred has really helped me. I needed around 30 lakhs as an education loan. But I did not have any collateral, and I was also confused regarding documents and the process. At that point, I was looking for guidance. Then I came across EpiCred, and they helped me understand things in a simple way about education loans, and also helped me get an education loan that was best for my profile. Thank you.
        </>
      ),
      country: 'England',
      flag: '/home/testimonials/country/england.webp',
      loanAmount: '30 Lakhs',
      university: 'University Of Bedfordshire',
    },
    {
      studentPicUrl: '/home/testimonials/boy.webp',
      name: 'Saurabh',
      review: (
        <>
          I had very little idea about how education loans worked, but EpiCred made the entire process so simple. They provided free guidance at every step and took care of all the formalities. All I had to do was wait for the disbursement. Highly recommend their services.
        </>
      ),
      country: 'United States',
      flag: '/home/testimonials/country/usa.svg',
      loanAmount: '70 Lakhs',
      university: 'Parsons School Of Design',
    },
    {
      studentPicUrl: '/home/testimonials/girl.webp',
      name: 'Namita',
      review: (
        <>
          They explained my options clearly and made sure all the paperwork was done correctly. Getting the loan was easier than I expected. I got approved for a huge sum of 50 lakhs.
        </>
      ),
      country: 'Ireland',
      flag: '/home/testimonials/country/ireland.svg',
      loanAmount: '50 Lakhs',
      university: 'Griffith College',
    },
    {
      studentPicUrl: '/home/testimonials/girl.webp',
      name: "Ankita",
      review: (
        <>
          I didn’t think getting an education loan could be so simple. Going directly through banks seemed like a lot of complex tasks, but EpiCred handled all the steps and kept me updated throughout. I could focus on my admission while they took care of the loan process.
        </>
      ),
      country: 'United Kingdom',
      flag: '/home/testimonials/country/uk.svg',
      loanAmount: '50 Lakhs',
      university: 'Warwick Business School',
    },
    {
      studentPicUrl: '/home/testimonials/boy.webp',
      name: 'Kanan',
      review: (
        <>
          There are so many terms like moratorium, floating rates, fixed rates, and even collateral. As a student who has never taken an education loan, it was too much for me. That is why I thought, why not get the right guidance? I had already heard of EpiCred, so I decided to try them. It was a really good experience and their loan experts explained everything simply, and I got 50 lakhs, all without collateral.
        </>
      ),
      country: 'New Zealand',
      flag: '/home/testimonials/country/uk.svg',
      loanAmount: '50 Lakhs',
      university: 'University of Otago',
    },

  ];

  return (
    <div>
      <Nav>
        <div className="home-page">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqSchemaData),
            }}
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
            onButton2Click={() => null}
            showStudentLoan={true}
          />

          <ClaimFormDialog
            isShow={isDialogOpen}
            onClose={handleFormClose}
            prize="Abroad-education-loan"
            onClickName="Abroad-education-loan"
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
          <StudentTestimonialsCommon studentsReviewList={studentsReviewList} />
          <ReadyApply />
          {/* <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Abroad Education Loan!" isLoading={isLoading} /> */}
          <div id="form" className='pt-16 '>
            <AbroadEducationServiceForm onClickName='apply now button' />
          </div>
          <FaqPage />
          <AuthorName authorId='Abhishek-Rawat-1' />
        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default Page;