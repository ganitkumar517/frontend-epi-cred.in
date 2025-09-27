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
import TaxDeduction from './TaxDeduction'
import LoanProcessingTime from './LoanProcessingTime'
import DocumentsRequired from './DocumentsRequired'
import PreVisa from './PreVisa'
import CommonChallenges from './CommonChallenges'
import Step from './Step'
import HowToCalculate from './HowToCalculate'
import OurPartners from './OurPartner'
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
            "name": "USA Education Loan"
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
                    title="USA Education Loan"
                    description='Get the best education loan to study in the USA with EpiCred'
                    descriptionColor="#000"
                    logoSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756280951/image_dnj4js.webp"
                    logoAlt="usa-flag"
                    interestRate="Starting from 9.45%"
                    serviceCharge="Free of cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col lg:gap-12 md:gap-6 gap-4 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >So, are you a student who is planning to study in the USA? If yes, that is a great choice because the quality of education and even networking opportunities you will get there would help you throughout your career. Congratulations if you have already received an offer letter.  Now, as you are ready to study at your dream school, the cost of education  can be a major challenge. Studying any course in the USA, whether it is a bachelor's, a master's, or even a PhD, can be very expensive and can  can be extremely expensive. This is why most students who go to the USA for their studies also take out education loans.</p>
                    </div>
                    <WhyStudy />
                    <Types />
                    <Cost />
                    <ExpenseCovered />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"USA Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}
                    <TopBanks />
                    <LoanAmount />
                    <InterestRates />
                    <RepaymentTerms />
                    <TaxDeduction />
                    <LoanProcessingTime />
                    <DocumentsRequired />
                    <PreVisa />
                    <CommonChallenges />
                    <Step />
                    <HowToCalculate />
                    <OurPartners description='We at EPiCred know that finding the best is a complex process and takes too much effort. You will have to remember the jargon and compare it here and there, searching for the best student loan option. Things get worse if you do not have collateral to provide. All in all, there are plenty of things you will have to go through in this process. But here is what you can do: If you really want to find the best education loan, EpiCred can help you. We make this complex process very easy for you and take care of everything step by step, and there is no service charge. Additionally, we are partnered with multiple lenders. Here is the list:' />
                    <HowToApply />
                    <div id='form' className='pt-16'>
                        <CountryForm onClickName='apply now button' countryName='USA' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Abhishek-Rawat-1' />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"USA Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}

                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
