import React from 'react'
import Loan_Comparison from './bank-Loan_Comparison'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import ToolBanner from '@/components/common/ToolBanner'

export default function page() {
    return (
        <div>
            <Nav>
                <div className='home-page'>
                   <ToolBanner
                               title="BANK COMPARISON TOOL"
                               listItems={[
                                 "Compare interest rates",
                                 "Check processing fees",
                                 "View loan tenures",
                                 "Choose the top lender",
                               ]}
                               button1Text="Compare Banks"
                               rightImageSrc="/refer-earn/banner-pic.png"
                               absoluteImageSrc="/refer-earn/comparison.png"
                               absoluteImageWidth={380}
                               absoluteImageHeight={380}
                             />
                    <Loan_Comparison />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
