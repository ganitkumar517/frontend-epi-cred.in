import React from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import TermsAndConditions from '@/components/terms-&-conditions/TermsAndConditions'

export default function page() {
    return (
        <div>
            <Nav>
                <div className='home-page'>
                   <TermsAndConditions/>
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

