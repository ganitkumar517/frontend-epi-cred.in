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
                    title="Ireland"
                    description='Find the real and accurate cost of living in just a few easy steps.'
                    descriptionColor="#000"
                    logoSrc="/country-image/ireland.png"
                    logoAlt="ireland-flag"
                    listItems={[
                        'Ideal for Study Abroad Planning',
                        'Location Specific Insights',
                        'Monthly and Annual Estimates',
                    ]}
                />
                <div className='flex flex-col lg:gap-12 md:gap-9 gap-6 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >You are also planning to pursue higher studies in Ireland? Many Indian students are choosing Ireland for higher studies, not just for its world-class universities, but also for its vibrant lifestyle and strong career opportunities after graduation. Before planning to live in Ireland, make sure you financially prepare your budget according to their cost of living. Ireland cost of living is quite expensive as compared to India, from rent and groceries to transport and health insurance, expenses can add up quickly if you're not prepared. In this, we will find out the real cost of living in Ireland and how to overcome overspending in Ireland. </p>
                    </div>
                    <Why />
                    <BreakDown />
                    <Hidden />
                    <FactorsAffecting />
                    <Tips />
                    <HowEpiCred title="How EpiCred Helps You Fund Your "
                        gradient="Living Expenses in Ireland" countryName='Ireland' />
                    <div className='  lg:px-20 px-4 flex flex-col gap-6 '>
                        <CTAButton description='Reach out now and take the first step to move to your dream destination to study in Ireland.' buttonText='Book your slot now' onClick={() => window.location.href = "#form"} />
                    </div>
                    <div className='pt-12' id='form'>
                        <CostOfLivingForm onClickName='apply now button' countryName='Ireland' />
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
