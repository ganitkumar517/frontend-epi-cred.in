'use client'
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
import IdfcBankLenderForm from '@/components/common/forms/lenders/IdfcBankLenderForm'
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
            "name": "IDFC Bank Education Loan"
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
                    bgColor='#910000'
                    textColor='#910000'
                    title="IDFC Bank Education Loan"
                    descriptionColor='#000000'
                    logoSrc='/bank-logo/idfc.png'
                    logoAlt='IDFC First Bank'
                    interestRate="Starting from 9.05%"
                    serviceCharge="Free of Cost"
                    marginMoney="Nil"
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
                    <div id='form' className='pt-16'>
                        <IdfcBankLenderForm onClickName='apply now button' />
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



