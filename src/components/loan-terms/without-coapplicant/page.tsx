'use client'

import LoanTermBanner from '@/components/common/LoanTermsBanner'
import Nav from '@/components/common/Nav'
import React, { useState } from 'react'
import Footer from '@/components/common/Footer'
import { useRouter } from 'next/navigation';
import EducationLoanWithout from './EducationLoanWithout'
import EligibilityCriteria from './EligibilityCriteria'
import KeyFactors from './KeyFactors'
import HowToApply from './HowToApply'
import ContactForm from './ContactForm'
import TopOffers from './TopOffers'
import PropellFin from './PropellFin'
import ProsCons from './ProsCons'
import FaqPage from './Faq'
import WithoutCoApplicantForm from '@/components/common/forms/loan-terms/WithoutCoApplicantForm'
import AuthorName from '@/components/common/AuthorName'


const page = () => {
    const router = useRouter();

    return (
        <div>
            <Nav>

                <LoanTermBanner
                    title=" Education Loan Without Co-applicant"
                    listItems={[
                        "No income proof needed",
                        "Collateral-based approval",
                        "High loan amounts",
                        "Covers full expenses",
                    ]}
                    button1Text="Check Eligibility"
                    button2Text="Apply Now"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px]  h-[300px] hidden md:block"
                    rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756378847/without-coapplicant_certwx.png"
                    onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                    onButton2Click={() => null}
                />
                <div className='flex flex-col lg:gap-12 md:gap-6 gap-4 mt-12'>
                    <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 '>Education is one of the most powerful tools for personal and professional   growth. However, pursuing higher education is can be quite expensive. Many students turn to education loans to fund their dreams of studying in India or abroad. Most lenders traditionally require a co-applicant—typically a parent or guardian—to co-sign the loan. But what if you don’t have one? That’s where education loans without a co-applicant come into play.</p>
                    <EducationLoanWithout />
                    <EligibilityCriteria />
                    <KeyFactors />
                    <HowToApply />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"Education Loan Without Co-applicant"} leadBySource={''} country={''} onClickName={''} /> */}
                    <TopOffers />
                    <PropellFin />
                    <ProsCons />
                    <div id='form' className='pt-6'>
                        <WithoutCoApplicantForm onClickName='apply now button' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Abhishek-Rawat-1' />

                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
