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
            title="ESTIMATE FUTURE EARNINGS"
            listItems={[
              "Country-wise salary insights",
              "Industry-based projections",
              "Helps set realistic goals",
              "Supports financial planning",
            ]}
            button1Text="Check Earnings"
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/future.png"
            absoluteImageWidth={400}
            absoluteImageHeight={400}
          />
                <InputValue />
            </div>
            <Footer />
        </Nav>
    )
}

