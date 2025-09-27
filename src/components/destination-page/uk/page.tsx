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
import TaxDeduction from './TaxDeduction'
import LoanProcessingTime from './LoanProcessingTime'
import PreVisa from './PreVisa'
import CommonChallenges from '../new-zealand/CommonChallenges'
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
            "name": "UK Education Loan"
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
                    title="UK Education Loan"
                    description='Get the best education loan to study in the UK with EpiCred'
                    descriptionColor="#000"
                    logoSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756293965/United_thfjqg.webp"
                    logoAlt="uk-flag"
                    interestRate="Starting from 9.03%"
                    serviceCharge="Free of cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >Want to move to the UK to chase your dreams and pursue higher education? Make your dream a reality and navigate financial burden with an education loan. The reality of converting Rupees into GBP (Great British Pound) hits hard for many young aspiring students. Your aspirations should not come with a big price tag!  </p>
                        <p>The education loans cover tuition fees, living expenses, study materials, and more ensuring that you focus on your studies without financial stress. Banks and financial institutions typically offer them at flexible terms and competitive interest rates. </p>
                        <p>EpiCred presents to you a comprehensive guide to unlock your academic success. Read this article to make an informed decision and figure out how to navigate the financial stress of moving abroad.</p>
                    </div>
                    <WhyStudy />
                    <Types />
                    <Cost />
                    <ExpensesCovered />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"UK Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}
                    <TopBanks />
                    <LoanAmount />
                    <InterestRates />
                    <RepaymentTerms />
                    <TaxDeduction />
                    <LoanProcessingTime />
                    <PreVisa />
                    <CommonChallenges />
                    <Step />
                    <HowToCalculate />
                    <OurPartners description='While choosing any lender to finance your education loan, there are a lot of things to keep in mind. It can be overwhelming to figure out which lender is best suited for your needs. 

You are not alone! Talk to one of our financial experts at EpiCred today to figure out the next step in your academic journey. Additionally, we are partnered with multiple lenders. Here is the list:'/>
                    <HowToApply />
                    <div id='form' className='pt-16'>
                        <CountryForm onClickName='apply now button' countryName='UK' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Simran-Jakhar-4' />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"UK Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}



                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
