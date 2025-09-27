'use client'

import BankBanner from '@/components/common/BankBanner'
import Nav from '@/components/common/Nav'
import React from 'react'
import Footer from '@/components/common/Footer'
import History from '@/components/services/common/History'
import InterestRate from './InterestRate'
import Expenses from './Expenses'
import CourseEligible from './CourseEligible'
import EligibleRequire from './EligibleRequire'
import Documentation from './Documentation'
import EducationStruggle from './EducationStruggle'
import RepaymentTerms from './RepaymentTerms'
import FaqPage from './Faq'
import Country from '@/components/trending-page/Country'
import CountryCard from '@/components/services/abroad-loan/Country'
import OurServices from '@/components/services/abroad-loan/OurServices'
import MajorBenefits from './MajorBenefits'
import HowToApply from './HowToApply'
import LeapBankLenderForm from '@/components/common/forms/lenders/LeapBankLenderForm'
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
      "name": "LeapFinance Education Loan"
    }]
  }



  return (
    <div>
      <Nav>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <BankBanner
          bgColor="#443FFE"
          textColor="#1D196E"
          title="LeapFinance Education Loan"
          descriptionColor="#000"
          logoSrc="/bank-logo/leap.png"
          logoAlt="leap"
          interestRate="Starting from 8.45%"
          serviceCharge="Free of Cost"
          marginMoney="NIL"
        />
        <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 mt-16'>Leap Finance is an online financial platform that assists Indian students in securing education loans for studying abroad. It offers low-interest loans with no collateral requirement and can provide up to 100% of the tuition fees and other costs such as living costs and travel.</p>
        <History
          heading="Types of Education Loans   "
          highlight=" Offered by Leap Finance"
          description1=""
          description2="Leap Finance provides both collateral and non-collateral loans. You can get flexible non-collateral options here as Leap Finance believes in investing in an applicant’s future potential not in the accumulated wealth and assets. Leap Finance aims to simplify overseas education financing and make it convenient for Indian students by combining professional guidance with a seamless online loan process. "
        />
        <InterestRate />
        <Expenses />
        <CourseEligible />
        <MajorBenefits />
        <EligibleRequire />
        <Documentation />
        <EducationStruggle />
        <RepaymentTerms />
        <HowToApply />
        <OurServices />
        <CountryCard />
        <div id='form' className='pt-16'>
          <LeapBankLenderForm onClickName='apply now button' />
        </div>
        <FaqPage />
        <AuthorName authorId='Abhishek-Rawat-1' />

        <Footer />
      </Nav>
    </div>
  )
}

export default page
