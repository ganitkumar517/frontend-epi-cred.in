'use client'

import BankBanner from '@/components/common/BankBanner'
import Nav from '@/components/common/Nav'
import React from 'react'
import Footer from '@/components/common/Footer'
import History from '@/components/services/common/History'
import CountryCard from '@/components/services/abroad-loan/Country'
import OurServices from '@/components/services/abroad-loan/OurServices'
import TypesEducation from './TypesEducation'
import RateBreakdown from './RateBreakdown'
import ExpenseCover from './ExpenseCover'
import CourseEligible from './CourseEligible'
import MajorBenefits from './MajorBenefits'
import EligibleRequire from './EligibleRequire'
import Documentation from './Documentation'
import CalculateEmi from './CalculateEmi'
import RepaymentTerms from './RepaymentsTerms'
import HowToApply from './HowToApply'
import FaqPage from './Faq'
import ProdigyLenderForm from '@/components/common/forms/lenders/ProdigyLenderForm'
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
            "name": "Prodigy Education Loan"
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
                    bgColor="#036BA2"
                    textColor="#036BA2"
                    title="Prodigy Education Loan"
                    descriptionColor="#000000"
                    logoSrc="/banks-logo/prodigy.png"
                    logoAlt="prodigy"
                    interestRate="Starting from 9.34%"
                    serviceCharge="Free of Cost"
                    marginMoney="7%"
                />
                <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 mt-16'>Prodigy Finance is a London-based financial technology firm that provides education loans to international postgraduate students. It was founded in 2007 by Cameron Stevens and two of his fellow INSEAD MBA class members. The firm was created to assist high-potential students who aspire to study abroad, particularly in highly ranked schools, with their financing issues.</p>
                <TypesEducation />
                <RateBreakdown />
                <ExpenseCover />
                <CourseEligible />
                <MajorBenefits />
                <EligibleRequire />
                <Documentation />
                <CalculateEmi />
                <RepaymentTerms />
                <HowToApply />
                <OurServices />
                <CountryCard />
                <div id='form' className='pt-16'>
                    <ProdigyLenderForm onClickName='apply now button' />
                </div>
                <FaqPage />
                <AuthorName authorId='Abhishek-Rawat-1' />

                <Footer />
            </Nav>
        </div>
    )
}

export default page
