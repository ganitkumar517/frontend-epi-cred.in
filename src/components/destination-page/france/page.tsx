'use client'

import CountryBanner from '@/components/common/CountryBanner'
import Nav from '@/components/common/Nav'
import React from 'react'
import Footer from '@/components/common/Footer'
import WhyStudy from './WhyStudy'
import Types from './Types'
import Cost from './Cost'
import ExpensesCovered from './ExpensesCovered'
import ContactForm from '@/components/loan-terms/without-coapplicant/ContactForm'
import TopBanks from './TopBanks'
import LoanAmount from './LoanAmount'
import InterestRates from './InterestRates'
import RepaymentTerms from './RepaymentTerms'
import LoanProcessingTime from './LoanProcessingTime'
import PreVisa from './PreVisa'
import CommonChallenges from './CommonChallenges'
import Step from './Step'
import HowToCalculate from './HowToCalculate'
import OurPartners from '../us-page/OurPartner'
import HowToApply from './HowToApply'
import FaqPage from './Faq'
import CountryForm from '@/components/common/forms/destination/CountryForm'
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
            "name": "Education Loan for Studying Abroad – Fund Your Global Education",
            "item": "https://epicred.in/abroad-education-loan"
        }, {
            "@type": "ListItem",
            "position": 3,
            "name": "France Education Loan"
        }]
    }


    return (
        <div>
            <Nav>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
                />
                <CountryBanner
                    textColor="#C71010"
                    title="France Education Loan"
                    description='Get the best education loan to study in the France with EpiCred'
                    descriptionColor="#000"
                    logoSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756297583/france_c4pg0v.webp"
                    logoAlt="france-flag"
                    interestRate="Starting from 9.03%"
                    serviceCharge="Free of cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >Are you wondering whether to move to France to pursue your dreams? While you chase your dreams, you should not bear any financial burden. Many students choose an education loan for this purpose. An education loan to France covers your expenses  such as tuition, travel costs, laboratory fees, and purchase cost of books, laptops, and academic supplies, depending on your lender.  </p>
                        <p>You might be eligible for a 100% education loan! Connect with our financial experts at EpiCred to find out more.</p>
                        <p>Learn everything you need to know about an education loan to France in this article. With a comprehensive guide about eligibility criteria, interest rates, and expenses  you’ll be prepared to take the next step in your academic journey.</p>
                    </div>
                    <WhyStudy />
                    <Types />
                    <Cost />
                    <ExpensesCovered />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"France Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}
                    <TopBanks />
                    <LoanAmount />
                    <InterestRates />
                    <RepaymentTerms />
                    <LoanProcessingTime />
                    <PreVisa />
                    <CommonChallenges />
                    <Step />
                    <HowToCalculate />
                    <OurPartners description='There are a lot of factors to consider before applying for an education loan. Researching the best lender tailored perfectly to your needs takes time and effort. Let EpiCred help you! Connect with our financial experts today to understand everything about an education loan.

                    we are partnered with multiple lenders. Here is the list:' />
                    <HowToApply />
                    <div id='form' className='pt-16'>
                        <CountryForm onClickName='apply now button' countryName='France' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Simran-Jakhar-4' />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"France Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}


                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
