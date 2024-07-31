import React from 'react'
import BlogLandingPage from './BlogLandingPage'
import Nav from '../layout/Nav'
import Footer from '../layout/Footer'

export default function page() {
    return (
        <div>
            <Nav>
                <BlogLandingPage />
                <Footer />
            </Nav>
        </div>
    )
}
