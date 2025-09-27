'use client'
import React from 'react'
import Nav from '@/components/common/Nav'
import BankBanner from '@/components/common/BankBanner'
import Footer from '@/components/common/Footer'
import TypesEducation from './TypesEducation'
import InterestRate from './InterestRate'
import CourseEligible from './CourseEligible'
import MajorBenefits from './MajorBenefits'
import Eligbility from './Eligibility'
import Documentation from './Documentation'
import HowToApply from './HowToApply'
import FaqPage from './Faq'
import ExpenseCover from './ExpensesCover'
import CalculateEmi from './CalculateEmi'
import RepaymentTerms from './RepaymentTerms'
import BobLenderForm from '@/components/common/forms/lenders/BobLenderForm'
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
            "name": "BOB Education Loan"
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
                    bgColor='#E65E21'
                    textColor='#E65E21'
                    title="BOB Education Loan"
                    descriptionColor='#000000'
                    logoSrc='/bank-logo/bob.webp'
                    logoAlt='Bank of Baroda'
                    interestRate="Starting from 9.45%"
                    serviceCharge="Free of Cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 '>
                    <p className='md:text-sm text-xs font-light mt-10 lg:px-20 md:px-10 px-4'>Bank of Baroda offers education loans under various schemes like Baroda Scholar (for abroad), Baroda Gyan (for India), and special options for premier institutions. Students can get up to ₹150 lakh for overseas studies, with interest rates starting from 8.15% per annum. The bank provides collateral-free loans up to ₹40 lakh for select top institutes and offers concessions for female applicants. Repayment tenure can go up to 15 years, including a moratorium period.</p>
                    <TypesEducation />
                    <InterestRate />
                    <ExpenseCover />
                    <CourseEligible />
                    <MajorBenefits />
                    <Eligbility />
                    <Documentation />
                    <CalculateEmi />
                    <RepaymentTerms />
                    <HowToApply />
                    <div id='form' className='pt-16'>
                        <BobLenderForm onClickName='apply now button' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Abhishek-Rawat-1' />
                </div>



                {/* <Faq /> */}
                <Footer />
            </Nav>
        </div>
    )
}

export default Page



