'use client'

import LoanTermBanner from '@/components/common/LoanTermsBanner'
import Nav from '@/components/common/Nav'
import React, { useState } from 'react'
import Footer from '@/components/common/Footer'
import { useRouter } from 'next/navigation';
import GeneralDocuments from './GeneralDocuments'
import FinancialDocuments from './FinancialDocument'
import DocumentsRequired from './DocumentsRequired'
import FaqPage from './Faq'
import RequireDocumentsForm from '@/components/common/forms/loan-terms/RequireDocumentsForm'
import AuthorName from '@/components/common/AuthorName'



const page = () => {
    const router = useRouter();

    return (
        <div>
            <Nav>

                <LoanTermBanner
                    title=" Documents Required for an Education Loan"
                    listItems={[
                        "No income proof needed",
                        "Collateral-based approval",
                        "High loan amounts",
                        "Covers full expenses",
                    ]}
                    button1Text="Check Eligibility"
                    button2Text="Apply Now"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px]  h-[300px] hidden md:block"
                    rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756379827/documents-required_y1alwo.png"
                    onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                    onButton2Click={() => null}
                />
                <div className='flex flex-col lg:gap-12 md:gap-6 gap-4 mt-12'>
                    <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 text-justify'>Applying for an education loan is a big struggle for many students. From identity proof and income certificates to academic records, the process can feel overwhelming. Whether it's the top university in India or any prestigious university abroad, the education loan process is a stressful period for everyone. Let’s simplify your education loan journey by getting your documents in order. Here is the checklist for required documents for an education loan, whether you are applying for a domestic or international education loan, in the simplest way possible, so you can focus on your future, not on the education loan process.</p>
                    <GeneralDocuments />
                    <FinancialDocuments />
                    <DocumentsRequired />
                    <div id='form' className='pt-6'>
                        <RequireDocumentsForm onClickName='apply now button' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Simran-Jakhar-4' />

                </div>


                <Footer />
            </Nav>
        </div>
    )
}

export default page
