'use client'

import CountryBanner from '@/components/common/CountryBanner'
import Nav from '@/components/common/Nav'
import React from 'react'
import Footer from '@/components/common/Footer'
import Why from './Why'
import BreakDown from './Breakdown'
import Hidden from './Hidden'
import FactorsAffecting from './FactorsAffecting'
import Tips from './Tips'
import HowEpiCred from '../../germany/cost-of-living/HowEpiCred'
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton'
import FaqPage from './Faq'
import ContactForm from '@/components/loan-terms/without-coapplicant/ContactForm'
import Cost0fLivingBanner from '@/components/common/Cost0fLivingBanner'
import CostOfLivingForm from '@/components/common/forms/tools/CostOfLivingForm'
import AuthorName from '@/components/common/AuthorName'




const page = () => {


    return (
        <div>
            <Nav>
                <Cost0fLivingBanner
                    textColor="#C71010"
                    title="New Zealand"
                    description='Find the real and accurate cost of living in just a few easy steps.'
                    descriptionColor="#000"
                    logoSrc="/country-image/new-zealand.png"
                    logoAlt="new-zealand-flag"
                    listItems={[
                        'Ideal for Study Abroad Planning',
                        'Location Specific Insights',
                        'Monthly and Annual Estimates',
                    ]}
                />
                <div className='flex flex-col lg:gap-12 md:gap-9 gap-6 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p > Finding the actual cost of living in different countries was too hard in the past, but due to developed technologies and real analysis, you can also get a real update of the cost of living in New Zealand for international students. In this article, we will share with you the real expense-based cost of living and the factors that affect the cost of living in New Zealand. Studying in New Zealand and planning of budget is a best idea to avoid overspending, so make your plan today and focus on your studies to grab good opportunities. Let's break down the cost of living and understand the factors, tips, and real-based data analysis of the cost of living.</p>
                    </div>
                    <Why />
                    <BreakDown />
                    <Hidden />
                    <FactorsAffecting />
                    <Tips />
                    <HowEpiCred title="How EpiCred Helps You Fund Your "
                        gradient="Living Expenses in New Zealand" countryName='New Zealand' />
                    <div className='  lg:px-20 px-4 flex flex-col gap-6 '>
                        <CTAButton description='Reach out now and take the first step to move to your dream destination to study in New Zealand.' buttonText='Book your slot now' onClick={() => window.location.href = "#form"} />
                    </div>
                    <div id='form' className='pt-12'>
                        <CostOfLivingForm onClickName='apply now button' countryName='New Zealand' />
                    </div>
                    <FaqPage />
                    <AuthorName authorId='Simran-Jakhar-4' />

                    {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                        throw new Error('Function not implemented.')
                    }} prize={"Cost of living Germany"} leadBySource={''} country={''} onClickName={''} /> */}


                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
