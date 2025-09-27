'use client'

import LoanTermBanner from '@/components/common/LoanTermsBanner'
import Nav from '@/components/common/Nav'
import React, { useState } from 'react'
import Footer from '@/components/common/Footer'
import { useRouter } from 'next/navigation';
import MarginMoney from './MarginMoney'
import Features from './Features'
import ContactForm from '../without-coapplicant/ContactForm'
import Connection from './Connection'
import ZeroPercent from './ZeroPercent'
import Significance from './Significance'
import HowToCalculate from './HowToCalculate'
import Misconception from './Misconception'
import DomesticAbroad from './DomesticAbroad'
import FaqPage from './Faq'
import ChooseEpicred from './ChooseEpicred'
import MarginMoneyForm from '@/components/common/forms/loan-terms/MarginMoneyForm'
import AuthorName from '@/components/common/AuthorName'


const page = () => {
    const router = useRouter();


    return (
        <div>
            <Nav>

                <LoanTermBanner
                    title=" Margin Money in Education Loans"
                    listItems={[
                        "Claim Interest Deduction Under Section 80E",
                        "No Upper Limit on Interest Deduction",
                        "Available for India and Abroad Studies",
                        "Tax Benefit for 8 Consecutive Years",
                    ]}
                    button1Text="Check Eligibility"
                    button2Text="Apply Now"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px]  h-[300px] hidden md:block"
                    rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756379234/margin-money_dlzcah.png"
                    onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                    onButton2Click={() => null}
                />
                <div className='flex flex-col lg:gap-12 md:gap-6 gap-4 mt-12'>
                    <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 '>When it comes to securing an education loan, one critical aspect to consider is the margin in the education loan. Margin money is the portion of the total education cost that the borrower contributes upfront. The lender covers the remaining amount. This component is crucial in determining the total cost of your education loan and the extent of the financial support you will need.</p>
                    <MarginMoney />
                    <Features />
                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"Margin Money in Education Loans"} leadBySource={''} country={''} onClickName={''} /> */}
                    <Connection />
                    <ZeroPercent />
                    <Significance />
                    <HowToCalculate />
                    <Misconception />
                    <DomesticAbroad />
                    <ChooseEpicred />
                    <div id='form' className='pt-6'>
                        <MarginMoneyForm onClickName='apply now button' />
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
