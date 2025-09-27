'use client'

import LoanTermBanner from '@/components/common/LoanTermsBanner'
import Nav from '@/components/common/Nav'
import React, { useState } from 'react'
import Footer from '@/components/common/Footer'
import { useRouter } from 'next/navigation';
import IncomeTaxAct from './IncomeTaxAct'
import EducationLoan from './Educationloan'
import TaxExemption from './TaxExemption'
import ContactForm from '../without-coapplicant/ContactForm'
import FinancialInstitute from './FinancialInstitute'
import MaxDeduction from './MaxDeducation'
import StepsClaim from './StepsClaim'
import HowToApply from './HowToApply'
import FaqPage from './Faq'
import TexBenefitsForm from '@/components/common/forms/loan-terms/TexBenefitsForm'
import AuthorName from '@/components/common/AuthorName'



const page = () => {
    const router = useRouter();

    return (
        <div>
            <Nav>

                <LoanTermBanner
                    title=" Education Loan Tax Benefits"
                    listItems={[
                        "Claim Interest Deduction Under Section 80E",
                        "No Upper Limit on Interest Deduction",
                        "Available for India and Abroad Studies",
                        "Tax Benefit for 8 Consecutive Years",
                    ]}
                    button1Text="Check Eligibility"
                    button2Text="Apply Now"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px]  h-[300px] hidden md:block"
                    rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756378980/tax-benefits_hppkhn.png"
                    onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                    onButton2Click={() => null}
                />
                <div className='flex flex-col lg:gap-12 md:gap-6 gap-4 mt-12'>
                    <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 '>Higher studies involve considerable monetary expenses, and hence the majority of students and their parents decide to take education loans to fund these expenses. The good news? The Indian government offers significant education loan tax benefits to ease this financial burden. Under Section 80E of the Income Tax Act, the interest paid on education loans is eligible for tax deduction by the borrower.</p>
                    <IncomeTaxAct />
                    <EducationLoan />
                    <TaxExemption />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"Education Loan Tax Benefits"} leadBySource={''} country={''} onClickName={''} /> */}
                    <FinancialInstitute />
                    <MaxDeduction />
                    <StepsClaim />
                    <HowToApply />
                    <div id='form' className='pt-6'>
                        <TexBenefitsForm onClickName='apply now button' />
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
