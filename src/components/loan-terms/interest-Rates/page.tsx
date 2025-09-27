'use client'

import LoanTermBanner from '@/components/common/LoanTermsBanner'
import Nav from '@/components/common/Nav'
import React, { useState } from 'react'
import Footer from '@/components/common/Footer'
import { useRouter } from 'next/navigation';
import FactorsAffect from './FactorsAffect'
import EducationLoanRates from './EducationLoanRates'
import TipsGet from './TipsGet'
import FaqPage from './Faq'
import InterestRateForm from '@/components/common/forms/loan-terms/InterestRateForm'
import AuthorName from '@/components/common/AuthorName'


const page = () => {
    const router = useRouter();


    return (
        <div>
            <Nav>

                <LoanTermBanner
                    title=" Education Loan Interest Rates"
                    listItems={[
                        "Claim Interest Deduction Under Section 80E",
                        "No Upper Limit on Interest Deduction",
                        "Available for India and Abroad Studies",
                        "Tax Benefit for 8 Consecutive Years",
                    ]}
                    button1Text="Check Eligibility"
                    button2Text="Apply Now"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px]  h-[300px] hidden md:block"
                    rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756379370/interest-rates_cpjfoc.png"
                    onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                    onButton2Click={() => null}
                />
                <div className='flex flex-col lg:gap-12 md:gap-6 gap-4 mt-12'>
                    <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 '>Planning to pursue higher education but worried about expenses? An education loan can be your financial backbone, but choosing the right lender with the best interest rate is very crucial.If you are planning to study in India or heading abroad, this guide will help you understand how education loan interest rates work, what factors affect them, and how different banks and NBFCs compare..</p>
                    <FactorsAffect />
                    <EducationLoanRates />
                    <TipsGet />
                    <div id='form' className='pt-6'>
                        <InterestRateForm onClickName='apply now button' />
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
