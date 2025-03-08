import Nav from '@/components/common/Nav'
import React from 'react'
import ReferBanner from '../../components/refer-earn/ReferBanner'

import Footer from '@/components/common/Footer'
import HowItWork from '@/components/refer-earn/HowItWork'
import TermsCondition from '@/components/refer-earn/TermsCondition'
import ReferLink from '@/components/refer-earn/ReferLink'

const page = () => {
  return (
    <Nav>
      <head>
                <title>Refer & Earn with EpiCred – Help Friends, Get Rewarded!</title>
                <meta
                    name="description"
                    content="Refer friends to EpiCred and earn exciting rewards! Help them secure the best education loan for studying in India or abroad while you enjoy exclusive benefits. Start referring now!"
                />
                <meta
                    property="og:title"
                    content="Refer & Earn with EpiCred – Help Friends, Get Rewarded!"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/ru56jofa300126fxdp0i.svg"/>
                <meta
                    property="og:description"
                    content="Refer friends to EpiCred and earn exciting rewards! Help them secure the best education loan for studying in India or abroad while you enjoy exclusive benefits. Start referring now!"
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/refer-&-earn" />
            </head>
      <div className='home-page'>
        <ReferBanner />
        <ReferLink />
        <HowItWork />
        <TermsCondition />
      </div>
      <Footer />
    </Nav>
  )
}

export default page
