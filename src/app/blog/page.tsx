'use client'
import React from 'react'
import BlogLandingPage from './BlogLandingPage'
import Nav from "@/components/common/Nav"
import Footer from "@/components/common/Footer"


export default function page() {

    return (
        <div className='h-auto'>
            <Nav>
                <div className='home-page'>
                    < BlogLandingPage />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
