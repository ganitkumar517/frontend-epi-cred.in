'use client'

import CountryBanner from '@/components/common/CountryBanner'
import Nav from '@/components/common/Nav'
import React from 'react'
import Footer from '@/components/common/Footer'
// import WhyStudy from './WhyStudy'
// import Types from './Types'
// import Cost from './Cost'
// import ExpenseCovered from './ExpenseCovered'
// import ContactForm from '@/components/loan-terms/without-coapplicant/ContactForm'
// import TopBanks from './TopBanks'
// import LoanAmount from './LoanAmount'
// import InterestRates from './InterestRates'
// import RepaymentTerms from './RepaymentTerms'
// import TaxDeduction from './TaxDeduction'
// import LoanProcessingTime from './LoanProcessingTime'
// import PreVisa from './PreVisa'
// import CommonChallenges from './CommonChallenges'
// import Step from './Step'
// import HowToCalculate from './HowToCalculate'
// import OurPartners from '../us-page/OurPartner'
// import HowToApply from './HowToApply'
// import FaqPage from './Faq'






const page = () => {


    return (
        <div>
            <Nav>
                <CountryBanner
                    textColor="#C71010"
                    title="Canada Education Loan"
                    description='Get the best education loan to study in the Canada with EpiCred'
                    descriptionColor="#000"
                    logoSrc="/country-image/canadas.png"
                    logoAlt="canada"
                    interestRate="Starting from 9.45%"
                    serviceCharge="Free of cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6'>
                        <p >Canada is a very popular place for international students worldwide because it has such good universities offering so many opportunities and experiences. But, yes, obtaining higher education in Canada can end up costing quite a lot. This is where you will need an education loan so that you can fund your studies.</p>
                    </div>
                    {/* <WhyStudy />
                    <Types />
                    <Cost />
                    <ExpenseCovered />
                    <ContactForm isShow={false} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={undefined} leadBySource={''} country={''} onClickName={''} />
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
                    <OurPartners />
                    <HowToApply />
                    <FaqPage /> */}



                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
