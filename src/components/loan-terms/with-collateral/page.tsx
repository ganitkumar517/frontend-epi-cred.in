'use client'

import LoanTermBanner from '@/components/common/LoanTermsBanner'
import Nav from '@/components/common/Nav'
import React, { useState } from 'react'
import Footer from '@/components/common/Footer'
import { useRouter } from 'next/navigation';
import Collateral from './Collateral'
import Types from './Types'
import HowMuch from './HowMuch'
import Features from './Features'
import DocumentsRequired from './DocumentsRequired'
import AdditionalDocuments from './AdditionalDocuments'
import TopBanks from './TopBanks'
import GovernmentSchemes from './GovernmentSchemes'
import Benefits from './Benefits'
import ProsConsLoan from './ProsCons'
import HowToApply from './HowToApply'
import FaqPage from './Faq'
import Provides from './Provides'
import DomesticEducation from './DomesticEducation'
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import LoanWithCollateralForm from '@/components/common/forms/loan-terms/LoanWithCollateralForm'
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
                    title=" Education Loans with Collateral "
                    listItems={[
                        "Supports Multiple Countries",
                        "Instant & Reliable Process",
                        "Easy-to-Start Application Process",
                        "Ideal for Collateral Cases",
                    ]}
                    button1Text="Check Eligibility"
                    button2Text="Apply Now"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px]  h-[300px] hidden md:block"
                    rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756378932/with-collateral_fmdr2c.png"
                    onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                    onButton2Click={() => null}
                />
                <div className='flex flex-col lg:gap-12 md:gap-6 gap-4 mt-12'>
                    <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 '>Planning for higher education but worried about the high costs? You're not alone. Many students face this challenge—some abandon their dreams, while others use education loans to fund them. If you want to attend a prestigious institution or a prestigious college overseas, taking out an education loan might be your best bet. Having a thorough understanding of your alternatives is crucial, though. Collateralized education loans, sometimes referred to as secured education loans, are among the most dependable choices for students.</p>
                    <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 '>An education loan with collateral—also called a secured education loan—is ideal for students needing high loan amounts at lower interest rates. If you require a higher amount of money at comparatively low interest rates, these loans are perfect. Easier for Indian students to pursue quality education without compromising their financial stability because the loans typically require the pledge of an asset, such as a property, a fixed deposit, or an insurance policy, as collateral. </p>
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
                    <Collateral />
                    <Types />
                    <Provides />
                    <HowMuch />
                    <Features />
                    <DocumentsRequired />
                    <AdditionalDocuments />
                    <TopBanks />
                    <GovernmentSchemes />
                    <Benefits />
                    <DomesticEducation />
                    <ProsConsLoan />
                    <HowToApply />
                    <div id='form' className='pt-6'>
                        <LoanWithCollateralForm onClickName='apply now button' />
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
