import React from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import PrivacyPolicy from '@/components/privacy-policy/PrivacyPolicy'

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
