import React from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from '../../components/common/Banner'
import InputValue from './InputValue'
import ToolBanner from '../common/ToolBanner'



export default function page() {
    return (
        <Nav>
            <div className='home-page'>
            <ToolBanner
            title="ROI CALCULATOR"
            listItems={[
              "Predict future salary",
              "Compare tuition vs. income",
              "Find high-ROI courses",
              "Make smarter financial decisions",
            ]}
            button1Text="Calculate ROI"
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/roi.png"
            absoluteImageWidth={400}
            absoluteImageHeight={400}
          />
                <InputValue />

            </div>
            <Footer />
        </Nav>
    )
}

