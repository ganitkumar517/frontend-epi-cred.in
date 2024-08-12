import React from 'react'
import PrivacyPolicy from './PrivacyPolicy'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'

export default function page() {
    return (
        <div>
            <Nav>
                <div className='home-page'>
                    <PrivacyPolicy />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
