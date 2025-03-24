import React from 'react'
import BlogLandingPage from './BlogLandingPage'
import Nav from "@/components/common/Nav"
import Footer from "@/components/common/Footer"
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'EpiCred Blog: Insights on Education Loans & Study Abroad',
    description:
        "Explore EpiCred's blog for expert advice on education loans, financial planning, and essential tips to make your study abroad journey smooth and successful.",
    openGraph: {
        title: 'EpiCred Blog: Insights on Education Loans & Study Abroad',
        description:
            "Explore EpiCred's blog for expert advice on education loans, financial planning, and essential tips to make your study abroad journey smooth and successful.",
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png',
                alt: 'EpiCred Blog',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/blog',
    },
}

export default function Page() {
    return (
        <div className='h-auto'>
            <Nav>
                <div className='home-page'>
                    <BlogLandingPage />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
