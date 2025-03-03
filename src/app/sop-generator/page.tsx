import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '../../components/common/Banner'
import Steps from '@/components/sop-generator/Steps'
import YourSop from '@/components/sop-generator/YourSop'
import React from 'react'

const page = () => {
  return (
    <div>
      <head>
                <title>Free SOP Generator for Study Abroad</title>
                <meta
                    name="description"
                    content="Create a strong Statement of Purpose (SOP) with our free generator. Get expert tips to improve your university application."
                />
                <meta
                    property="og:title"
                    content="Free SOP Generator for Study Abroad"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/f7tpb1z6735qmxoozxij.svg"/>
                <meta
                    property="og:description"
                    content="Create a strong Statement of Purpose (SOP) with our free generator. Get expert tips to improve your university application."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/sop-generator" />
            </head>
      <Nav>
        <Banner title={<>SOP Generator</>}
          description={<>Easily generate a statement of purpose for University applications</>}
          imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/f7tpb1z6735qmxoozxij.svg"
        />
        <div className='`block lg:flex justify-center`'>
          <div className='mx-auto'><Steps /></div>
        </div>
        <Footer />
      </Nav>
    </div>
  )
}

export default page



