'use client'
import BankBanner from '@/components/common/BankBanner'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import React from 'react'
import History from '@/components/services/common/History'
import TypeEducation from './TypeEducation'
import ExpensesCover from './ExpensesCover'
import CoursesEligible from './CoursesEligible'
import MajorBenefits from './MajorBenefits'
import EligibleRequire from './EligibilityRequire'
import Documentation from './Documentation'
import EducationLoanManualEMI from './EducationLoanManualEMI'
import FaqPage from './Faq'
import RateBreakdown from './RateBreakdown'
import OurServices from '@/components/services/abroad-loan/OurServices'
import CountryCard from '@/components/services/abroad-loan/Country'
import IncredBankLenderForm from '@/components/common/forms/lenders/IncredBankLenderForm'
import AuthorName from '@/components/common/AuthorName'


const page = () => {
  const breadcrumbSchema =
  {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "Epicred - Fund your Education Dream",
      "item": "https://epicred.in/"
    }, {
      "@type": "ListItem",
      "position": 2,
      "name": "Education Loans – Secure the Best Study Loan for India and Abroad",
      "item": "https://epicred.in/education-loan"
    }, {
      "@type": "ListItem",
      "position": 3,
      "name": "InCred Education Loan"
    }]
  }



  return (
    <div>
      <Nav>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <BankBanner />
        <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 mt-16'>Pursuing higher studies, especially abroad, typically costs a lot. While scholarships and savings would help you cover the costs, most students will still need some financial help to cover the whole amount. InCred is one of the emerging players in this domain and it has already helped many students to fund their education abroad. </p>
        <History
          heading="Overview of  "
          highlight=" InCred Education Loan"
          description1=""
          description2="InCred Finance, which is a NBFC, was established in 2016. The company provides education loans, personal loans, merchant loans and even business loans. The company has already helped students by providing them with tailored education loans for their studies abroad. InCred Finance become a unicorn in the year 2023 and received ET best brand award for 5 consecutive years. "
        />
        <TypeEducation />
        <RateBreakdown />
        <ExpensesCover />
        <CoursesEligible />
        <MajorBenefits />
        <EligibleRequire />
        <Documentation />
        <EducationLoanManualEMI />
        <History
          heading="How to Apply for an    "
          highlight=" InCred Education Loan Via EpiCred?"
          description1=""
          description2="Now, we understand that getting an education loan is quite a complex process. In order to make this process smooth and hustle free, you can contact EpiCred. Our education loan experts will help you in this process and will take care of everything from documentation to loan disbursal. You just need to wait for the money to be transferred to your bank account.  "
        />
        <div className='md:px-10 lg:px-20 px-4'>
          <p className='md:text-sm text-xs font-light '>Looking for the best education loan options? Let us help you secure the right loan tailored to your study plans</p>
          <div className='flex flex-col justfiy-center items-center mt-6'>
            <a href='#form'>
              <button
                className="shin bg-custom-effect p-2 w-full lg:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
              >
                Talk To our Expert
              </button>
            </a>
          </div>

        </div>
        <OurServices />
        <CountryCard />
        <div id='form' className='pt-16'>
          <IncredBankLenderForm onClickName='apply now button' />
        </div>
        <FaqPage />
        <AuthorName authorId='Abhishek-Rawat-1' />
        <Footer />
      </Nav>
    </div>
  )
}

export default page
