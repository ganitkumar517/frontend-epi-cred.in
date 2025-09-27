'use client'

import BankBanner from '@/components/common/BankBanner'
import Nav from '@/components/common/Nav'
import React from 'react'
import Introducation from './Introducation'
import Types from './Types'
import InterestCard from './InterestRate'
import Expenses from './Expenses'
import CoursesEligible from './CoursesEligible'
import KeyBenefits from './KeyBenefits'
import Footer from '@/components/common/Footer'
import FaqPage from './Faq'
import EligibilityCriteria from './EligibilityCriteria'
import RepaymentTerms from './RepaymentTerms'
import CalculateEmi from './CalculateEmi'
import ApplyEpicred from './ApplyEpicred'
import EssentialTerms from './EssentialTerms'
import CoapplicantDoc from './CoapplicantDoc'
import ToolService from './ToolService'
import AvanseLenderForm from '@/components/common/forms/lenders/AvanseLenderForm'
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
      "name": "Avanse Education Loan"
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
          bgColor="#16717D"
          textColor="#16717D"
          title="Avanse Education Loan"
          descriptionColor="#000"
          logoSrc="/bank-logo/avanse.svg"
          logoAlt="avanse"
          interestRate="Starting from 10.50%"
          serviceCharge="Free of cost"
          marginMoney="Nill"
        />
        <div className=''>
          <Introducation />
        </div>

        <Types />
        <InterestCard />
        <Expenses />
        <CoursesEligible />

        <KeyBenefits />
        <EligibilityCriteria />
        <EssentialTerms />
        <CoapplicantDoc />
        <CalculateEmi />
        <div className='md:px-10'>
          <ToolService />
        </div>


        <RepaymentTerms />
        <ApplyEpicred />
        <div id='form' className='pt-12'>
          <AvanseLenderForm onClickName='submit button' />
        </div>
        <FaqPage />
        <AuthorName authorId='Simran-Jakhar-4' />
        <Footer />
      </Nav>
    </div>
  )
}

export default page
