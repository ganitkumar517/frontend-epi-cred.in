import React from 'react'
import Footer from './Footer'
import BecomePartner from './BecomePartner'
import Faq from './FaqSection'
import { Compare } from '@mui/icons-material'
import CompareGlance from './CompareGlance'
import CoachingPrograms from './CoachingPrograms'
import WhyPartner from './WhyPartner'
import Banner from './Banner'
import Nav from '../common/Nav'
import PartnerWorks from './PartnerWorks'
import PartnerSuccessStory from './PartnerSuccessStory'

export default function page() {
    return (
        <div>
            <Nav partnerPage={true}>
                <Banner />
                <WhyPartner />
                <PartnerWorks />
                <CoachingPrograms />
                <CompareGlance />
                <PartnerSuccessStory />
                <Faq />
                <BecomePartner />
                <Footer />
            </Nav>
        </div>
    )
}
