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
import Steps from './Steps'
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
            "name": "Canada Education Loan"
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
                    title="Canada Education Loan"
                    description='Get the best education loan to study in the Canada with EpiCred'
                    descriptionColor="#000"
                    logoSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756298036/canadas_kdkbkb.webp"
                    logoAlt="canada-flag"
                    interestRate="Starting from 9.45%"
                    serviceCharge="Free of cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >Canada is a very popular place for international students worldwide because it has such good universities offering so many opportunities and experiences. But, yes, obtaining higher education in Canada can end up costing quite a lot. This is where you will need an education loan so that you can fund your studies.</p>
                    </div>
                    <WhyStudy />
                    <Types />
                    <Cost />
                    <ExpenseCovered />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"Canada Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}
                    <TopBanks />
                    <LoanAmount />
                    <InterestRates />
                    <RepaymentTerms />
                    <LoanProcessingTime />
                    <PreVisa />
                    <CommonChallenges />
                    <Steps />
                    <HowToCalculate />
                    <OurPartners description='We at EPiCred know that finding the best is a complex process and takes too much effort. You will have to remember the jargon and compare it here and there, searching for the best student loan option. Things get worse if you do not have collateral to provide. All in all, there are plenty of things you will have to go through in this process. But here is what you can do: If you really want to find the best education loan, EpiCred can help you. We make this complex process very easy for you and take care of everything step by step, and there is no service charge. Additionally, we are partnered with multiple lenders. Here is the list:' />
                    <HowToApply />
                    <div id='form' className='pt-16'>
                        <CountryForm onClickName='apply now button' countryName='Canada' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Abhishek-Rawat-1' />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"Canada Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}


                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
