import React from 'react'
import CurrencyConverter from './CurrencyConverter'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from './Banner'
import FAQ from '@/components/home/FAQ'

export default function page() {
    return (
        <Nav>
            <div className='home-page'>
                <Banner />
                <CurrencyConverter />
                <FAQ />
            </div>
            <Footer />
        </Nav>
    )
}
