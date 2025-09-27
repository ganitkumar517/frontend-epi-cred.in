'use client'

import LoanTermBanner from '@/components/common/LoanTermsBanner'
import Nav from '@/components/common/Nav'
import React, { useState } from 'react'
import Footer from '@/components/common/Footer'
import { useRouter } from 'next/navigation';
import EducationLoan from './EducationLoan'
import TypesEducationLoan from './TypesEducationLoan'
import EligibiityCriteria from './EligibiityCriteria'
import DocumentsRequired from './DocumentsRequired'
import TopCountries from './TopCountries'
import Benefitsloan from './Benefitsloan'
import ChooseEpicred from './ChooseEpicred'
import GovernmentSchemes from './GovernmentSchemes'
import ProsCons from './ProsConsLoan'
import TipsImprove from './TipsImprove'
import HowToApply from './HowtoApply'
import FaqPage from './Faq'
import TopLenders from './TopLenders'
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import LoanWithoutCollateralForm from '@/components/common/forms/loan-terms/LoanWithoutCollateralForm'
import AuthorName from '@/components/common/AuthorName'



const page = () => {
    const router = useRouter();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    return (
        <div>
            <Nav>

                <LoanTermBanner
                    title=" Education Loan without Collateral"
                    listItems={[
                        "Supports Multiple Countries",
                        "Instant & Reliable Process",
                        "Easy-to-Start Application Process",
                        "Ideal for No Collateral Cases",
                    ]}
                    button1Text="Check Eligibility"
                    button2Text="Apply Now"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px]  h-[300px] hidden md:block"
                    rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756376370/without-collateral_eptg9u.png"
                    onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                    onButton2Click={() => null}
                />
                <div className='flex flex-col lg:gap-12 md:gap-6 gap-4 mt-12'>
                    <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 '>Millions of students pursue higher courses each year, most of whom face financial problems like high budgets, loan disbursement, and education loans. Sometimes, an education loan is a bigger challenge than an admission. The loans for education do not require any assets or security are ideal for students seeking a hassle-free way to finance their studies.  For many students, collateralizing property or any asset for a loan isn't possible; that's where education loans without collateral come into the picture.</p>
                    <div className='lg:px-20 md:px-10 px-4'>
                        <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                            <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                                Need Help in Getting an Education Loan?
                            </p>
                            <a href='#form'>
                                <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                                    <p
                                        className='font-bold text-center text-gradient '

                                    >
                                        Apply Now
                                    </p>
                                </button>
                            </a>
                        </div>
                        <ClaimFormDialog
                            isShow={isDialogOpen}
                            onClose={handleFormClose}
                            prize='Education Loan'
                            onClickName="lenders Education Loan"
                        />
                    </div>
                    <EducationLoan />
                    <TypesEducationLoan />
                    <EligibiityCriteria />
                    <DocumentsRequired />
                    <TopCountries />
                    <Benefitsloan />
                    <TopLenders />
                    <ChooseEpicred />
                    <GovernmentSchemes />
                    <ProsCons />
                    <TipsImprove />
                    <HowToApply />
                    <div id='form' className='pt-6'>
                        <LoanWithoutCollateralForm onClickName='apply now button' />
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
