import React from 'react'
import CurrencyConverter from './CurrencyConverter'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from '../../components/common/Banner'
import FAQ from '@/components/home/FAQ'
import ToolBanner from '../common/ToolBanner'

export default function page() {
    return (
        <Nav>
            <div className='home-page'>
                <ToolBanner
                                                                         title="CURRENCY CONVERTER"
                                                                         listItems={[
                                                                           "Convert INR to any currency",
                                                                           "Stay updated on live rates",
                                                                           "Perfect for payments & fees",
                                                                           "Avoid surprise costs",
                                                                         ]}
                                                                         button1Text="Convert Now"
                                                                         rightImageSrc="/refer-earn/banner-pic.png"
                                                                         absoluteImageSrc="/refer-earn/currency.png"
                                                                         absoluteImageWidth={380}
                                                                         absoluteImageHeight={380}
                                                                       />
                <CurrencyConverter />
                <FAQ topic='currency-converter' />
            </div>
            <Footer />
        </Nav>
    )
}
