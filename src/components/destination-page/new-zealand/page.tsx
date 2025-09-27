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
            "name": "New Zealand Education Loan"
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
                    title="New Zealand Education Loan"
                    description='Get the best education loan to study in the New-Zealand with EpiCred'
                    descriptionColor="#000"
                    logoSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756294651/new-zealand_f9x0qk.webp"
                    logoAlt="new-zealand-flag"
                    interestRate="Starting from 9.03%"
                    serviceCharge="Free of cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >As an Indian student planning to study abroad, the cost of education is a significant factor to consider. Not all students get a scholarship. Here, an education loan becomes essential to help you cover most expenses, from fees to accommodation and more.</p>
                        <p>The amount you spend on your studies will vary from country to country. So, it is wise that you are well aware of how much it is going to cost you in your target country.  </p>
                        <p>You will find this helpful if you are someone who is thinking of studying in New Zealand and needs help to get a loan for that. We will discuss everything around it to help you make a better decision according to your needs.</p>
                    </div>
                    <WhyStudy />
                    <Types />
                    <Cost />
                    <ExpenseCovered />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"New Zealand Education Loan"} leadBySource={''} country={''} onClickName={''} /> */}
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
                    <OurPartners description='We at EpiCred know that finding the best is a complex process and takes too much effort. You will have to remember the jargon and compare it here and there, searching for the best student loan option. Things get worse if you do not have collateral to provide. All in all, there are plenty of things you will have to go through in this process. 

But here what you can do:If you are really looking for the best education loan, EpiCred is here to help.  

We make this complex process simple for you, guiding you through every step with care, and we do so without charging you a service fee. In addition, we have partnered with multiple lenders. Here is the list:'/>
                    <HowToApply />
                    <div id='form' className='pt-16'>
                        <CountryForm onClickName='apply now button' countryName='New Zealand' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Abhishek-Rawat-1' />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"New Zealand Education Loan"} leadBySource={''} country={''} onClickName={''} />
 */}

                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
