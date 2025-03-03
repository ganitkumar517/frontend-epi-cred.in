import React from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import TermsAndConditions from '@/components/terms-&-conditions/TermsAndConditions'

export default function page() {
    return (
        <div>
            <head>
                <title>Terms & Conditions - Epicred Services</title>
                <meta
                    name="description"
                    content="Read Epicred's terms and conditions to understand our policies on education loans, financial services, and user agreements."
                />
                <meta
                    property="og:title"
                    content="Terms & Conditions - Epicred Services"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/ru56jofa300126fxdp0i.svg"/>
                <meta
                    property="og:description"
                    content="Read Epicred's terms and conditions to understand our policies on education loans, financial services, and user agreements."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/terms-&-conditions" />
            </head>
            <Nav>
                <div className='home-page'>
                   <TermsAndConditions/>
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

