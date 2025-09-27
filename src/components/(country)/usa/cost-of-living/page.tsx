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
import CostOfLivingForm from '@/components/common/forms/tools/CostOfLivingForm'
import AuthorName from '@/components/common/AuthorName'




const page = () => {


    return (
        <div>
            <Nav>
                <Cost0fLivingBanner
                    textColor="#C71010"
                    title="USA"
                    description='Find the real and accurate cost of living in just a few easy steps.'
                    descriptionColor="#000"
                    logoSrc="/country-image/america.webp"
                    logoAlt="usa-flag"
                    listItems={[
                        'Ideal for Study Abroad Planning',
                        'Location Specific Insights',
                        'Monthly and Annual Estimates',
                    ]}
                />
                <div className='flex flex-col lg:gap-12 md:gap-9 gap-6 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >If you are planning to study in the USA, it's important to understand and know about the cost of living in the USA to avoid unexpected costs and expenses. The cost of living varies depending on lifestyle, location, college, etc. On average the international student may spend between $10,000 to $18,000 per year on living expenses excluding the college fee and extracurricular activities. Let's understand briefly about the cost of living in USA: </p>
                    </div>
                    <Why />
                    <BreakDown />
                    <OneTimeCost />
                    <FactorsAffecting />
                    <Tips />
                    <HowEpiCred title="How EpiCred Helps You Fund Your "
                        gradient="Living Expenses in USA" countryName='USA' />
                    <div className='  lg:px-20 px-4 flex flex-col gap-6 '>
                        <CTAButton description='Reach out now and take the first step to move to your dream destination to study in USA.' buttonText='Book your slot now' onClick={() => window.location.href = "#form"} />
                        <p className='md:text-sm text-xs font-light'>The USA is one of the most expensive countries, but if you plan and manage properly, you will easily manage your cost of living effectively. Before planning to study in the USA, keep these things in mind and prepare better financial planning to focus on studies and learning, not the unwanted expenses and stress.   </p>
                    </div>
                    <div id='form' className='pt-12'>
                        <CostOfLivingForm onClickName='apply now button' countryName='USA' />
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
