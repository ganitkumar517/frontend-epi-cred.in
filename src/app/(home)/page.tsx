'use client'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import BookSession from '@/components/home/BookSession'
import DreamDestination from '@/components/home/DreamDestination'
import FAQ from '@/components/home/FAQ'
import HowItWorks from '@/components/home/HowItWorks'
import ImpactNumbers from '@/components/home/ImpactNumbers'
import LandingPage from '@/components/home/LandingPage'
import OurLoanPartners from '@/components/home/OurLoanPartners'
import OurTools from '@/components/home/OurTools'
import ReferPage from '@/components/home/ReferPage'
import Services from '@/components/home/Services'
import StudentStories from '@/components/home/StudentStories'
import React, { useEffect } from 'react'


export default function page() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div >
      <Nav>
        <div className='home-page'>
          <LandingPage />
          <HowItWorks />
          <DreamDestination />
          <OurLoanPartners />
          <ImpactNumbers />
          <OurTools />
          <StudentStories />
          <Services />
          <FAQ topic='home-page' />
          <BookSession />
          <ReferPage />
        </div>
        <Footer />
      </Nav >
    </div >

  )
}
