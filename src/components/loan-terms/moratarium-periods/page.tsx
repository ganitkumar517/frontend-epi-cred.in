'use client'

import LoanTermBanner from '@/components/common/LoanTermsBanner'
import Nav from '@/components/common/Nav'
import React, { useState } from 'react'
import Footer from '@/components/common/Footer'
import { useRouter } from 'next/navigation';
import MoratoriumPeriod from './MoratoriumPeriod'
import Offer from './Offer'
import Importance from './Importance'
import GracePeriod from './GracePeriod'
import Tips from './Tips'
import FaqPage from './Faq'
import Considerations from './Considerations'
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import MoratoriumPeriodForm from '@/components/common/forms/loan-terms/MoratoriumPeriodForm'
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
                    title=" Moratorium Period for Education Loans"
                    listItems={[
                        "Available During Course + Grace Period",
                        "Eases Financial Burden While Studying",
                        "Delays EMI Until Repayment Begins",
                        "Works Well With Secured Loan Options",
                    ]}
                    button1Text="Check Eligibility"
                    button2Text="Apply Now"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px]  h-[300px] hidden md:block"
                    rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756378730/moratorium-period_tlh0lp.png"
                    onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                    onButton2Click={() => null}
                />
                <div className='flex flex-col lg:gap-12 md:gap-6 gap-4 mt-12'>
                    <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 '>If I told you, you could easily pursue your dream course from your dream university without worrying about paying back the loan till your college is completed. Yes, this can be possible, choosing a Moratorium period for an education loan. A moratorium period in an education loan is a grace period given by the lender (bank, NBFCs, or any other) where you don't have to start repaying your loan immediately. </p>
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
                            <ClaimFormDialog
                                isShow={isDialogOpen}
                                onClose={handleFormClose}
                                prize='Education Loan'
                                onClickName="lenders Education Loan"
                            />
                        </div>
                    </div>
                    <MoratoriumPeriod />
                    <Considerations />
                    <Offer />
                    <Importance />
                    <GracePeriod />
                    <Tips />
                    <div id="form" className='pt-6'>
                        <MoratoriumPeriodForm onClickName='apply now button' />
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
