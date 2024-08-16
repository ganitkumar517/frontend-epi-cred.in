'use client'
import React from 'react'
import BlogLandingPage from './BlogLandingPage'
import Nav from '../layout/Nav'
import Footer from '../layout/Footer'


export default function page() {

    return (
        <div className='h-auto'>
            <Nav>

                < BlogLandingPage />


                <Footer />
            </Nav>
        </div>
    )
}
