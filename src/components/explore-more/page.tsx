import React from 'react'
import SpinContent from './SpinContent'
import BestDeals from './BestDeals'
import ExploreScholarship from './ExploreScholarship'
import ExploreChat from './ExploreChat'
import FAQ from '../home/FAQ'
import BookSession from '../home/BookSession'

export default function page() {
    return (
        <div>
            <div className='h-8 bg-[#02347D] text-white font-bold'>Need Help? Talk to us at +91 1234567890 Or Request a Callback?</div>
            <SpinContent />
            <BestDeals />
            <ExploreScholarship />
            <ExploreChat />
            <FAQ topic='home-page' />
            <BookSession />
        </div>
    )
}
