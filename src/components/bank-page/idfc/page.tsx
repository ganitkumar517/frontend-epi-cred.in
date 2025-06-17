import React from 'react'
import Nav from '@/components/common/Nav'
import BankBanner from '@/components/common/BankBanner'
import Footer from '@/components/common/Footer'
import Introduction from './Introducation'
import Explore from './Explore'
import InterestRate from './InterestRate'
import FaqPage from './Faq'
import RepaymentTerms from './RepaymentTerms'
import HowToApply from './HowToApply'
import ExpenseCover from './ExpenseCover'
import CourseEligible from './CourseEligible'
import KeyBenefits from './KeyBenefits'
import EligibilityCriteria from './EligibilityCriteria'
import CalculateEmi from './CalculateEmi'
import EssentialDocuments from './EssentialDocuments'



const Page = () => {
    return (
        <div>
            <Nav>
                <BankBanner
                    bgColor='#910000'
                    textColor='#910000'
                    title="IDFC Bank Education Loan"
                    descriptionColor='#000000'
                    logoSrc='/bank-logo/idfc.png'
                    logoAlt='IDFC First Bank'
                    interestRate="Starting from 9.05%"
                    serviceCharge="Free of Cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 mt-12 '>
                    <Introduction />
                    <Explore />
                    <InterestRate />
                    <ExpenseCover />
                    <CourseEligible />
                    <KeyBenefits />
                    <EligibilityCriteria />
                    <EssentialDocuments />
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



