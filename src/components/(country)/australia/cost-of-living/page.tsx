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
                    title="Australia"
                    description='Find the real and accurate cost of living in just a few easy steps.'
                    descriptionColor="#000"
                    logoSrc="/country-image/aus.png"
                    logoAlt="australia-flag"
                    listItems={[
                        'Ideal for Study Abroad Planning',
                        'Location Specific Insights',
                        'Monthly and Annual Estimates',
                    ]}
                />
                <div className='flex flex-col lg:gap-12 md:gap-9 gap-6 mt-12'>
                    <div className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 flex flex-col gap-6 text-justify'>
                        <p >Pursuing higher education in Australia will be a great option, because of numerous reasons including world-renowned universities, and great career opportunities after completion of the course. Places like the USA, the UK, or countries of Europe are comparably expensive as compared to Australia, which is more budget-friendly for international students. But this is not enough to estimate the cost of living, while university brochures and travel photos show the exciting side. Understanding the cost of living in Australia and planning can make all the difference.</p>
                        <p>Here, understand all the factors affecting the cost of living and find out the average monthly expenses in Australia for international students.</p>
                    </div>
                    <Why />
                    <BreakDown />
                    <OneTimeCost />
                    <FactorsAffecting />
                    <Tips />
                    <HowEpiCred title="How EpiCred Helps You Fund Your "
                        gradient="Living Expenses in Australia" countryName='Australia' />
                    <div className='  lg:px-20 px-4 flex flex-col gap-6 '>
                        <CTAButton description='Reach out now and take the first step to move to your dream destination to study in Australia.' buttonText='Book your slot now' onClick={() => window.location.href = "#form"} />
                    </div>
                    <div id='form' className='pt-12'>
                        <CostOfLivingForm onClickName='book slow now button' countryName='Australia' />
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
