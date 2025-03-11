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

    <Nav>
       <head>
                <title>EpiCred – Easy Education Loans for India & Abroad | Compare & Apply</title>
                <meta
                    name="description"
                    content="Get the best education loan for studying in India and abroad with EpiCred. Compare loan options, interest rates, and eligibility from top banks and lenders. Apply hassle-free today!"
                />
                <meta
                    property="og:title"
                    content="EpiCred – Easy Education Loans for India & Abroad | Compare & Apply"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png"/>
                <meta
                    property="og:description"
                    content="Get the best education loan for studying in India and abroad with EpiCred. Compare loan options, interest rates, and eligibility from top banks and lenders. Apply hassle-free today!"
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in" />
            </head>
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
  )
}
