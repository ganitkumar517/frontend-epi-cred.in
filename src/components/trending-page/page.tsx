'use client'
import React from 'react'
import dynamic from 'next/dynamic'

const BannerPage = dynamic(() => import('./BannerPage'))
// const Nav = dynamic(() => import('../common/Nav'))
const Challenges = dynamic(() => import('./Challenges'))
const Country = dynamic(() => import('./Country'))
const Lenders = dynamic(() => import('./Lenders'))
const HowApply = dynamic(() => import('./HowApply'))
const Mission = dynamic(() => import('./Mission'))
const YoutubeSection = dynamic(() => import('./YoutubeSection'))
const WhyChoose = dynamic(() => import('./WhyChoose'))
const TryOut = dynamic(() => import('./TryOut'))
const FooterSection = dynamic(() => import('./FooterSection'))
// const Testimonials = dynamic(() => import('./Testimonials'))

export default function page() {
    return (
        <div className='min-w-80'>
            <div className=''>
                <BannerPage />
                <Challenges />
                <Country />
                <Lenders />
                <HowApply />
                <Mission />
                <YoutubeSection />
                <WhyChoose />
                {/* <Testimonials /> */}
                <TryOut />
            </div>
            <FooterSection />
        </div>
    )
}
