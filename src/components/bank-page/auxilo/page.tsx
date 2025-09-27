'use client'
import BankBanner from '@/components/common/BankBanner'
import React from 'react'
import OverviewTable from './OverviewTable'
import Types from './Types'
import ExpensesCover from './ExpensesCover'
import CoursesEligible from './CoursesEligible'
import KeyBenefits from './KeyBenefits'
import InterestRate from './InterestRate'
import EligibilityCriteria from './EligibilityCriteria'
import Documents from './Documents'
import CalculateEmi from './CalculateEmi'
import RepaymentOption from './RepaymentOption'
import HowToApply from './HowToApply'
import FaqPage from './Faq'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import OurServices from '@/components/services/abroad-loan/OurServices'
import CountryCard from '@/components/services/abroad-loan/Country'
import AuxiloLenderForm from '@/components/common/forms/lenders/AuxiloLenderForm'
import AuthorName from '@/components/common/AuthorName'

export default function page() {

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
            "name": "Auxilo Education Loan"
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
                    bgColor="#F36E1C"
                    textColor="#F36E1C"
                    title="Auxilo Education Loan"
                    descriptionColor="#000"
                    logoSrc="/bank-logo/auxilo.svg"
                    logoAlt="auxilo"
                    interestRate="Starting from 11%"
                    serviceCharge="Free of cost"
                    marginMoney="7%"
                />
                <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 mt-16'>Auxilo Finserve Private Limited (Auxilo) is a Non-Banking Financial Company (NBFC) regulated by the Reserve Bank of India. It provides education loan to students studying both in India and abroad with feasible terms and competitive interest rates. Students can experience hassle-free, fast tracked loan application process and flexible loan repayment option with Auxilo Finserv. Students aspiring to study abroad can benefit from Auxilo's Overseas Education Loan, which provides admissions coverage to 1,400+ universities and colleges across 25+ countries.</p>
                <OverviewTable />
                <Types />
                <ExpensesCover />
                <CoursesEligible />
                <KeyBenefits />
                <InterestRate />
                <EligibilityCriteria />
                <Documents />
                <CalculateEmi />
                <RepaymentOption />
                <HowToApply />
                <OurServices />
                <CountryCard />
                <div id='form' className='pt-16'>
                    <AuxiloLenderForm onClickName='submit button' />
                </div>
                <FaqPage />
                <AuthorName authorId='Simran-Jakhar-4' />

                <Footer />
            </Nav>
        </div>
    )
}
