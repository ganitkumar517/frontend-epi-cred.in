'use client'
import React from 'react'
import BlogLandingPage from './BlogLandingPage'
import Nav from "@/components/common/Nav"
import Footer from "@/components/common/Footer"


export default function page() {

    return (
        <div className='h-auto'>
            <Nav>
            <head>
                <title>EpiCred Blog: Insights on Education Loans & Study Abroad</title>
                <meta
                    name="description"
                    content="Explore EpiCred's blog for expert advice on education loans, financial planning, and essential tips to make your study abroad journey smooth and successful."
                />
                <meta
                    property="og:title"
                    content="EpiCred Blog: Insights on Education Loans & Study Abroad"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg"/>
                <meta
                    property="og:description"
                    content="Explore EpiCred's blog for expert advice on education loans, financial planning, and essential tips to make your study abroad journey smooth and successful."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/blog" />
            </head>
                <div className='home-page'>
                    < BlogLandingPage />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
