import React from 'react'
import LandingPage from './LandingPage'
import TagNav from './TagNav'
import OurLoanPartners from './OurLoanPartners'
import DreamDestination from './DreamDestination'
import ImpactNumbers from './ImpactNumbers'
import Services from './Services'
import FAQ from './FAQ'
import BookSession from './BookSession'
import OurTools from './OurTools'
import StudentStories from './StudentStories'
import HowItWorks from './HowItWorks'

export default function page() {
    return (
        <div className='overflow-hidden'>
            <LandingPage />
            <div className='py-16 px-10 flex gap-6 justify-evenly'>
                <TagNav startedText={"Zero"} endText={"hidden charges"} />
                <TagNav startedText={"Best interest"} endText={"upto 9.2 %"} />
                <TagNav startedText={"Without"} endText={"collateral"} />
                <TagNav startedText={"Same day"} endText={"disbursement"} />
                <TagNav startedText={"99.9 %"} endText={"success rate"} />
            </div>
            <OurLoanPartners />
            <DreamDestination />
            <HowItWorks />
            <ImpactNumbers />
            <OurTools />
            <StudentStories />
            <Services />
            <FAQ />
            <BookSession />
        </div>
    )
}
