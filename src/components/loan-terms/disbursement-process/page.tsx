'use client'

import LoanTermBanner from '@/components/common/LoanTermsBanner'
import Nav from '@/components/common/Nav'
import React, { useState } from 'react'
import Footer from '@/components/common/Footer'
import { useRouter } from 'next/navigation';
import LoanDisbursement from './LoanDisbursement'
import LetterSanction from './LetterSanction'
import DifferentTypes from './DiferentTypes'
import HowGovernment from './HowGovernment'
import HowToMake from './HowToMake'
import DocumentsRequired from './DocumentsRequired'
import ChooseEpicred from './ChooseEpicred'
import CancelEducation from './CancelEducation'
import FaqPage from './Faq'
import LoanDisbursementForm from '@/components/common/forms/loan-terms/LoanDisbursementForm'
import AuthorName from '@/components/common/AuthorName'



const page = () => {
    const router = useRouter();

    return (
        <div>
            <Nav>

                <LoanTermBanner
                    title=" Education Loan Disbursement Process "
                    listItems={[
                        "No income proof needed",
                        "No Upper Limit on Interest Deduction",
                        "Available for India and Abroad Studies",
                        "Tax Benefit for 8 Consecutive Years",
                    ]}
                    button1Text="Check Eligibility"
                    button2Text="Apply Now"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px]  h-[300px] hidden md:block"
                    rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756379918/disbursement-process_ogd5zo.png"
                    onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                    onButton2Click={() => null}
                />
                <div className='flex flex-col lg:gap-12 md:gap-6 gap-4 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >Education loan disbursement refers to the process by which a lender releases the sanctioned loan amount, either to the borrower or directly to the educational institution. This ensures that tuition fees, living expenses, and other academic costs are paid on time. </p>
                        <p >The disbursement can be made in full or in installments, depending on the terms agreed upon between the borrower and the lender.</p>
                    </div>
                    <LoanDisbursement />
                    <LetterSanction />
                    <DifferentTypes />
                    <HowGovernment />
                    <HowToMake />
                    <DocumentsRequired />
                    <ChooseEpicred />
                    <CancelEducation />
                    <div id='form' className='pt-6'>
                        <LoanDisbursementForm onClickName='apply now button' />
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
