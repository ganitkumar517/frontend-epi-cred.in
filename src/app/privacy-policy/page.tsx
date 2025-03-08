import React from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import PrivacyPolicy from '@/components/privacy-policy/PrivacyPolicy'

export default function page() {
    return (
        <div>
            <Nav>
            <head>
                <title>Privacy Policy – Your Data Security Matters | EpiCred</title>
                <meta
                    name="description"
                    content="Read EpiCred’s Privacy Policy to understand how we collect, use, and protect your personal information. Your privacy and data security are our top priorities."
                />
                <meta
                    property="og:title"
                    content="Privacy Policy – Your Data Security Matters | EpiCred"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/ru56jofa300126fxdp0i.svg"/>
                <meta
                    property="og:description"
                    content="Read EpiCred’s Privacy Policy to understand how we collect, use, and protect your personal information. Your privacy and data security are our top priorities."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/privacy-policy" />
            </head>
                <div className='home-page'>
                    <PrivacyPolicy />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
