'use client'

import React, { useRef } from 'react'
import CurrencyConverter from './CurrencyConverter'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from '../../components/common/Banner'
import FAQ from '@/components/home/FAQ'
import ToolBanner from '../common/ToolBanner'

export default function page() {
  const internationalSectionRef = useRef<HTMLDivElement>(null);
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
                                                                          rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                                                           absoluteImageClassName="xl:w-[380px] xl:h-[350px] lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] "
                                                                         rightImageSrc="/refer-earn/banner-pic.png"
                                                                         absoluteImageSrc="/refer-earn/currency.png"
                                                                         absoluteImageWidth={380}
                                                                         absoluteImageHeight={380}
                                                                         onButton1Click={() => {
                                                                          internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                                                               }}
                                                                       />
                                                                       <div ref={internationalSectionRef}>

                <CurrencyConverter />
                                                                       </div>
                <FAQ topic='currency-converter' />
            </div>
            <Footer />
        </Nav>
    )
}
