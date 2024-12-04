import React from 'react'
import CurrencyConverter from './CurrencyConverter'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from '../../components/common/Banner'
import FAQ from '@/components/home/FAQ'

export default function page() {
    return (
        <Nav>
            <div className='home-page'>
                <Banner title={<>Currency Converter</>}
                    description={<>Convert currencies for accurate international transactions.</>}
                    imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/cxa99ldjfvvvnulwaahr.svg"
                />
                <CurrencyConverter />
                <FAQ topic='currency-converter' />
            </div>
            <Footer />
        </Nav>
    )
}
