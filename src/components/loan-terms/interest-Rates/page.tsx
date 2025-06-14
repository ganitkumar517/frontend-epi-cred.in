'use client'

import LoanTermBanner from '@/components/common/LoanTermsBanner'
import Nav from '@/components/common/Nav'
import React, { useState } from 'react'
import Footer from '@/components/common/Footer'
import { useRouter } from 'next/navigation';


const page = () => {
    const router = useRouter();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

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
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                    rightImageSrc="/refer-earn/banner-pic.png"
                    onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                    onButton2Click={() => setIsDialogOpen(true)}
                />
                <div className='flex flex-col gap-12 mt-12'>
                    <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 '>Higher studies involve considerable monetary expenses, and hence the majority of students and their parents decide to take education loans to fund these expenses. The good news? The Indian government offers significant education loan tax benefits to ease this financial burden. Under Section 80E of the Income Tax Act, the interest paid on education loans is eligible for tax deduction by the borrower.</p>

                </div>


                <Footer />
            </Nav>
        </div>
    )
}

export default page
