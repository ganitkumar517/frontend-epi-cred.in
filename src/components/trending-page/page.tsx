'use client'
import React from 'react'
import BannerPage from './BannerPage'
import Nav from '../common/Nav'
import Challenges from './Challenges'
import Country from './Country'
import Lenders from './Lenders'
import HowApply from './HowApply'
import Mission from './Mission'
import YoutubeSection from './YoutubeSection'
import WhyChoose from './WhyChoose'
import TryOut from './TryOut'
import FooterSection from './FooterSection'
import Testimonials from './Testimonials'

export default function page() {
    return (
        <div className='min-w-80'>
            <Nav>
                <div className=''>
                    <BannerPage />
                    <Challenges />
                    <Country />
                    <Lenders />
                    <HowApply />
                    <Mission />
                    <YoutubeSection />
                    <WhyChoose />
                    <Testimonials />
                    <TryOut />
                </div>
                <FooterSection />
            </Nav>
        </div>
    )
}
