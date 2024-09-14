import React from 'react'
import Banner from './Banner'
import AboutSection from './AboutSection'
import OurVision from './OurVision'
import FounderSection from './FounderSection'
import WhyEpiCred from './WhyEpiCred'
import BookSession from '../home/BookSession'
import ImpactNumbers from '../home/ImpactNumbers'
import Nav from '../common/Nav'
import Footer from '../common/Footer'

export default function AboutUs() {
    return (
        <Nav>
            <div className="home-page">
                <Banner />
                <AboutSection />
                <OurVision />
                <ImpactNumbers />
                <FounderSection />
                <WhyEpiCred />
                <BookSession />
            </div>
            <Footer />
        </Nav>
    )
}
