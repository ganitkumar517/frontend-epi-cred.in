'use client';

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
import ReferPage from './ReferPage'

export default function page() {
    return (
        <div>
            <LandingPage />
            <HowItWorks />
            <DreamDestination />
            <OurLoanPartners />
            <ImpactNumbers />
            <OurTools />
            <StudentStories />
            <Services />
            <FAQ />
            <BookSession />
            <ReferPage />
        </div>
    )
}
