'use client'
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
import IciciBankLenderForm from '@/components/common/forms/lenders/IciciBankLenderForm'
import AuthorName from '@/components/common/AuthorName'


const Page = () => {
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
            "name": "ICICI Bank Education Loan"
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
                    bgColor='#FD8D0C'
                    textColor='#0B314C'
                    title="ICICI Bank Education Loan"
                    descriptionColor='#000000'
                    logoSrc='/bank-logo/icici.png'
                    logoAlt='Bank of Baroda'
                    interestRate="Starting from 9.50%"
                    serviceCharge="Free of Cost"
                    marginMoney="0 to 15%"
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
                    <div id='form' className='pt-16'>
                        <IciciBankLenderForm onClickName='apply now button' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Simran-Jakhar-4' />

                </div>



                {/* <Faq /> */}
                <Footer />
            </Nav>
        </div>
    )
}

export default Page



