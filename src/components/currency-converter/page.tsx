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
                    imageSrc="/services/currency-converter.svg"
                />
                <CurrencyConverter />
                <FAQ topic='currency-converter' />
            </div>
            <Footer />
        </Nav>
    )
}
