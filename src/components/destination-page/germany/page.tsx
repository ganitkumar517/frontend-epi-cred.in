'use client'

import CountryBanner from '@/components/common/CountryBanner'
import Nav from '@/components/common/Nav'
import React from 'react'
import Footer from '@/components/common/Footer'
import WhyStudy from './WhyStudy'
import Types from './Types'
import Cost from './Cost'
import ExpenseCovered from './ExpenseCovered'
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
            "name": "Germany Education Loan"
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
                    title="Germany Education Loan"
                    description='Get the best education loan to study in the Germany with EpiCred'
                    descriptionColor="#000"
                    logoSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756295506/german_z5d5xq.webp"
                    logoAlt="germany-flag"
                    interestRate="Starting from 9.03%"
                    serviceCharge="Free of cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >If you are planning to move to Germany to pursue your higher education, you will get access to world-class education with innumerable networking and job opportunities.
                            However, moving across the world to Germany can pose a financial issue to students. Hence many students opt for an education loan. An education loan to Germany would cover your expenses like tuition, travel costs, laboratory fees, and the purchase of books, laptops, and academic supplies among other things.</p>
                        <p>We at EpiCred understand that moving abroad to Germany can be a financial burden for students. Connect with our experts today for a seamless transition to Germany.  </p>
                        <p>This article comprehensively covers everything- eligibility criteria, documents, interest rates, loan amount, Blocked Accounts, and much more. Read more to figure out how to take the next step in your academic journey.</p>
                    </div>
                    <WhyStudy />
                    <Types />
                    <Cost />
                    <ExpenseCovered />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"Germany Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}
                    <TopBanks />
                    <LoanAmount />
                    <InterestRates />
                    <RepaymentTerms />
                    <LoanProcessingTime />
                    <PreVisa />
                    <CommonChallenges />
                    <Step />
                    <HowToCalculate />
                    <OurPartners description='You don’t have to navigate this alone. Speak to one of our financial experts at EpiCred today to figure out the next step in your academic journey. Additionally, we are partnered with multiple lenders. Here is the list:' />
                    <HowToApply />
                    <div id='form' className='pt-16'>
                        <CountryForm onClickName='apply now button' countryName='Germany' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Simran-Jakhar-4' />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"Germany Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}


                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
