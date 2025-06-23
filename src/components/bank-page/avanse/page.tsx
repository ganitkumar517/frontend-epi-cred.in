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

const page = () => {
  return (
    <div>
      <Nav>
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
        <div className='px-4'>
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
        <FaqPage />
        <Footer />
      </Nav>
    </div>
  )
}

export default page
