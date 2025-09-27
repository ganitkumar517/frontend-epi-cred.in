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
            "name": "Ireland Education Loan"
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
                    title="Ireland Education Loan"
                    description='Get the best education loan to study in the Ireland with EpiCred'
                    descriptionColor="#000"
                    logoSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756295258/ireland_hioblo.webp"
                    logoAlt="ireland-flag"
                    interestRate="Starting from 9.03%"
                    serviceCharge="Free of cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >If you are thinking of going to Ireland for your higher studies, you must have done some research on which universities you would be targeting, and which course would be the best for you. But for most of the Indian students, the main concern is how to fund their studies. Studying abroad involves significant expenses and careful financial planning.</p>
                        <p>In this journey, an education loan for your studies abroad plays a big role. This helps you cover all the expenses that you would bear while studying. You will find this helpful if you are an Indian student who is planning to study in Ireland and looking for an education Loan for Ireland.  </p>
                        <p>This comprehensive guide covers all the essential details students should know before applying for an education loan for Ireland.</p>
                    </div>
                    <WhyStudy />
                    <Types />
                    <Cost />
                    <ExpenseCovered />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"Ireland Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}
                    <TopBanks />
                    <LoanAmount />
                    <InterestRates />
                    <RepaymentTerms />
                    <LoanProcessingTime />
                    <PreVisa />
                    <CommonChallenges />
                    <Step />
                    <HowToCalculate />
                    <OurPartners description='We at EPiCred know that finding the best is a complex process and takes too much effort. You will have to remember the jargon and compare it here and there, searching for the best student loan option. Things get worse if you do not have collateral to provide. All in all, there are plenty of things you will have to go through in this process. But here is what you can do: If you really want to find the best education loan, EpiCred can help you. We make this complex process very easy for you and take care of everything step by step, and there is no service charge. Additionally, we are partnered with multiple lenders. Here is the list:' />
                    <HowToApply />
                    <div id='form' className='pt-16'>
                        <CountryForm onClickName='apply now button' countryName='Ireland' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Abhishek-Rawat-1' />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"Ireland Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}


                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
