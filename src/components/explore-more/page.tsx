import React from 'react'
import SpinContent from './SpinContent'
import BestDeals from './BestDeals'
import ExploreScholarship from './ExploreScholarship'
import ExploreChat from './ExploreChat'
import FAQ from '../home/FAQ'
import BookSession from '../home/BookSession'
import Nav from '../common/Nav'
import Footer from '../common/Footer'

export default function page() {
    return (
        <Nav>
            <div className='home-page'>
                <div className='h-8 bg-[#02347D] text-white font-bold sm:text-base text-xs  flex justify-center items-center'>Need Help? Talk to us at +91 8968839609 Or Request a Callback?</div>
                <SpinContent />
                <BestDeals />
                <ExploreScholarship />
                <ExploreChat />
                <FAQ topic='home-page' />
                <BookSession />
            </div>
            <Footer />
        </Nav>
    )
}
