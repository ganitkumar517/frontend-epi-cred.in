import React from 'react'
import Nav from '@/components/common/Nav'
import BankBanner from '@/components/common/BankBanner'
import Footer from '@/components/common/Footer'
import Introduction from './Introduction'
import Explore from './Explore'
import Expense from './Expense'
import InterestRate from './InterestRate'
import CourseEligible from './CourseEligible'
import KeyBenefits from './KeyBenefits'
import HowToApply from './HowtoApply'
import FaqPage from './Faq'
import RepaymentTerms from './RepaymentTerms'
import CalculateEmi from './CalculateEmi'
import EligibilityCriteria from './EligibilityCriteria'
import EssentialTerms from './EssentialTerms'


const Page = () => {
    return (
        <div>
            <Nav>
                <BankBanner
                    bgColor='#FD8D0C'
                    textColor='#0B314C'
                    title="ICICI Bank Education Loan"
                    descriptionColor='#000000'
                    logoSrc='/bank-logo/icici.png'
                    logoAlt='Bank of Baroda'
                    interestRate="Starting from 9.50%"
                    serviceCharge="Free of Cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 mt-12 '>
                    <Introduction />
                    <Explore />
                    <Expense />
                    <InterestRate />
                    <CourseEligible />
                    <KeyBenefits />
                    <EligibilityCriteria />
                    <EssentialTerms />
                    <CalculateEmi />
                    <RepaymentTerms />
                    <HowToApply />
                    <FaqPage />
                </div>



                {/* <Faq /> */}
                <Footer />
            </Nav>
        </div>
    )
}

export default Page



