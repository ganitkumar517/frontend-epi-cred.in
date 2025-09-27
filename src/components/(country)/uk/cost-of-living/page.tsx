'use client'

import CountryBanner from '@/components/common/CountryBanner'
import Nav from '@/components/common/Nav'
import React from 'react'
import Footer from '@/components/common/Footer'
import Why from './Why'
import BreakDown from './Breakdown'
import OneTimeCost from './OneTimeCost'
import FactorsAffecting from './FactorsAffecting'
import Tips from './Tips'
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton'
import FaqPage from './Faq'
import ContactForm from '@/components/loan-terms/without-coapplicant/ContactForm'
import HowEpiCred from '../../germany/cost-of-living/HowEpiCred'
import Cost0fLivingBanner from '@/components/common/Cost0fLivingBanner'
import Miscellaneous from './Miscellaneous'
import CostOfLivingForm from '@/components/common/forms/tools/CostOfLivingForm'
import AuthorName from '@/components/common/AuthorName'




const page = () => {


    return (
        <div>
            <Nav>
                <Cost0fLivingBanner
                    textColor="#C71010"
                    title="UK"
                    description='Find the real and accurate cost of living in just a few easy steps.'
                    descriptionColor="#000"
                    logoSrc="/country-image/united.png"
                    logoAlt="uk-flag"
                    listItems={[
                        'Ideal for Study Abroad Planning',
                        'Location Specific Insights',
                        'Monthly and Annual Estimates',
                    ]}
                />
                <div className='flex flex-col lg:gap-12 md:gap-9 gap-6 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p> The United Kingdom is the one of the top places for higher studies. International students in the UK spend around £900–£1,300 per month (approximately INR 1 lakh to INR 1,500 thousand), depending on the location and lifestyle, excluding tuition fees. For the International students the average budget not only depends on the course you want to pursue in the UK, but it also depends on the daily expenses and cost of living. Let’s understand the detailed monthly costs, key factors influencing the cost, and tips to manage your budget in the UK. </p>
                    </div>
                    <Why />
                    <BreakDown />
                    <OneTimeCost />
                    <Miscellaneous />
                    <FactorsAffecting />
                    <Tips />
                    <HowEpiCred title="How EpiCred Helps You Fund Your "
                        gradient="Living Expenses in UK" countryName='UK' />
                    <div className='  lg:px-20 px-4 flex flex-col gap-6 '>
                        <CTAButton description='Reach out now and take the first step to move to your dream destination to study in United Kingdom.' buttonText='Book your slot now' onClick={() => window.location.href = "#form"} />
                    </div>
                    <div id='form' className='pt-12'>
                        <CostOfLivingForm onClickName='apply now button' countryName='UK' />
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
