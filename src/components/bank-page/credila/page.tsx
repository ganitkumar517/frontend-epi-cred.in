'use client'
import React from 'react'
import Nav from '@/components/common/Nav'
import BankBanner from '@/components/common/BankBanner'
import Footer from '@/components/common/Footer'
import Introduction from './Introduction'
import Benefits from './Benefits'
import Eligibility from './Eligibility'
import Emi from './Emi'
import Faq from './Faq'
import ToolService from '../avanse/ToolService'
import MajorBenefits from './MajorBenefits'
import CredilaLenderForm from '@/components/common/forms/lenders/CredilaLenderForm'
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
            "name": "Credila Education Loan"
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
                    bgColor='#154685'
                    textColor='#154685'
                    title="Credila Education Loan"
                    descriptionColor='#000000'
                    logoSrc='/bank-logo/credila.webp'
                    logoAlt='Credila'
                    interestRate="Starting from 10.50%"
                    serviceCharge="No Cost"
                    marginMoney="NIL"
                />

                <Introduction />
                {/* <Benefits /> */}
                <MajorBenefits />
                <Eligibility />
                <Emi />
                <div id='form' className='pt-16'>
                    <CredilaLenderForm onClickName='apply now button' />
                </div>
                <Faq />
                <AuthorName authorId='Abhishek-Rawat-1' />
                <Footer />
            </Nav>
        </div>
    )
}

export default Page