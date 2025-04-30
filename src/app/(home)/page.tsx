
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
import React from 'react'
import type { Metadata } from 'next'
import StudentTestimonials from '@/components/ad-page/StudentTestimonials'
import BankLenders from '@/components/ad-page/BankLenders'
import Head from 'next/head'

export const metadata: Metadata = {
  title: 'EpiCred – Easy Education Loans for India & Abroad | Compare & Apply',
  description:
    'Get the best education loan for studying in India and abroad with EpiCred. Compare loan options, interest rates, and eligibility from top banks and lenders. Apply hassle-free today!',
  openGraph: {
    title: 'EpiCred – Easy Education Loans for India & Abroad | Compare & Apply',
    description:
      'Get the best education loan for studying in India and abroad with EpiCred. Compare loan options, interest rates, and eligibility from top banks and lenders. Apply hassle-free today!',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png',
        alt: 'EpiCred Home page Image',
      },
    ],
  },
  alternates: {
    canonical: 'https://epicred.in',
  },
}

export default function Page() {
  const organizationSchema = {
    "@context": "http://www.schema.org",
    "@type": "Organization",
    "name": "EpiCred",
    "description": "Get the best education loan for studying in India and abroad with EpiCred. Compare loan options, interest rates, and eligibility from top banks and lenders.",
    "url": "https://epicred.in/",
    "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png",
    "logo": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png",
    "sameAs": [
      "https://www.linkedin.com/company/epicred/",
      "https://x.com/EpiCredofficial",
      "https://www.youtube.com/@epicred.official",
      "https://www.instagram.com/epicred.in/",
      "https://www.facebook.com/epicred.in/"
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+91 896-883-9609",
        "contactType": "customer complaints",
        "areaServed": ["IN"]
      }
    ]
  }

  return (
    <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        ></script>
      <Nav>
        <div className='home-page'>
          <LandingPage />
          <HowItWorks />
          <DreamDestination />
          <BankLenders />
          {/* <OurLoanPartners /> */}
          <ImpactNumbers />
          <OurTools />
          {/* <StudentStories /> */}
          <StudentTestimonials />
          <Services />
          <FAQ topic='home-page' />
          <BookSession />
          <ReferPage />
        </div>
        <Footer />
      </Nav>
    </>
  )
}