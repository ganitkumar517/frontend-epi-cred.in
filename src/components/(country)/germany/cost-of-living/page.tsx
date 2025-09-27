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
import HowEpiCred from './HowEpiCred'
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
                    title="Germany"
                    description='Find the real and accurate cost of living in just a few easy steps.'
                    descriptionColor="#000"
                    logoSrc="/country-image/german.png"
                    logoAlt="germany-flag"
                    listItems={[
                        'Ideal for Study Abroad Planning',
                        'Location Specific Insights',
                        'Monthly and Annual Estimates',
                    ]}
                />
                <div className='flex flex-col lg:gap-12 md:gap-9 gap-6 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >For Indian students eyeing higher education abroad, Germany often tops the list. And for good reasons. The universities there are globally recognized, the quality of education is top-notch, and in many cases, tuition fees are surprisingly low, especially at public institutions.</p>
                        <p>But while studying might be affordable, living in Germany comes with its financial demands. That's why it's wise to plan your budget well in advance. The cost of living varies depending on where you're staying and your lifestyle. Some German cities—like Munich and Hamburg—are known for their higher cost of living, while places like Leipzig, Dresden, or Aachen are generally more affordable. That's not all—there are always additional costs —buying household items, phone bills, occasional outings with friends, or even that warm winter jacket you didn't think you'd need. These things add up more quickly than expected.</p>
                        <p>In the next section, let's break down where your money typically goes each month as a student in Germany</p>
                    </div>
                    <Why />
                    <BreakDown />
                    <OneTimeCost />
                    <FactorsAffecting />
                    <Tips />
                    <HowEpiCred title="How EpiCred Helps You Fund Your "
                        gradient="Living Expenses in Germany" countryName='Germany' />
                    <div className='  lg:px-20 px-4 flex flex-col gap-6 '>
                        <CTAButton description='Reach out now and take the first step to move to your dream destination to study in Germany.' buttonText='Book your slot now' onClick={() => window.location.href = "#form"} />
                    </div>
                    <div id='form' className='pt-12'>
                        <CostOfLivingForm onClickName='apply now button' countryName='Germany' />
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
