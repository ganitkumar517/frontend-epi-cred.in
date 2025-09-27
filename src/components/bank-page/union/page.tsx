'use client'
import BankBanner from '@/components/common/BankBanner'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import React from 'react'
import History from '@/components/services/common/History'
import EducationLoanSchemes from './EducationLoanSchemes'
import InterestRate from './InterestRate'
import Documents from './Documents'
import Benefits from './Benefits'
import CalculateEmi from './CalculateEmi'
import Tips from './Tips'
import HowToApply from './HowToApply'
import FaqPage from './Faq'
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
            "name": "Union Bank Education Loan"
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
                    bgColor='#C2061F'
                    textColor='#C2061F'
                    title="Union Bank Education Loan"
                    descriptionColor='#000000'
                    logoSrc='/bank-logo/union.png'
                    logoAlt='Union Bank'
                    interestRate="Starting from 9.25%"
                    serviceCharge="Free of Cost"
                    marginMoney="Nil"
                />
                <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 mt-16'> Seeking higher studies usually incurs a considerable amount of money, particularly in pursuing studies in renowned institutions or abroad. That is where education loans step in to enable students to seek education irrespective of financial limitations. </p>
                <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 mt-6'>Union Bank of India, being one of India's major public sectors banks, has numerous education loan schemes that can help students from all walks of life. Let us see the different categories of education loans that they offer, how they are, who can apply, the interest rate, and how to apply. </p>
                <History
                    heading="Overview of  "
                    highlight=" Union Bank of India"
                    description1=""
                    description2="Union Bank of India is an old and trustworthy public sector bank of the country. It was established in 1919 and has evolved with time into a prominent nationalized bank having a strong presence across India. Union Bank has been a major support to students through its financial services for many years. Its education loan schemes are designed to make quality education affordable and accessible. By helping students pay for their education, Union Bank is contributing to the future of thousands of young Indians. "
                />
                <div className='flex flex-col gap-12'>
                    <EducationLoanSchemes />
                    <InterestRate />
                    <Documents />
                    <Benefits />
                    <CalculateEmi />
                    <Tips />
                    <HowToApply />
                    <FaqPage />
                    <AuthorName authorId='Abhishek-Rawat-1' />

                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
