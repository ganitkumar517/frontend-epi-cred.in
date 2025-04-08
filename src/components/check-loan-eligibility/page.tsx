
import Documents from '@/components/check-loan-eligibility/Documents'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import React from 'react'
import Banner from './Banner'
import Description from './Description'
import ToolBanner from '../common/ToolBanner'

const page = () => {
    return (
        <div>
            <Nav>
                <ToolBanner
                                              title="LOAN ELIGIBILITY CHECKER"
                                              listItems={[
                                                "Instant eligibility result",
                                                "No credit score impact",
                                                "Personalized loan suggestions",
                                                "Saves time and effort",
                                              ]}
                                              button1Text="Compare plans"
                                              rightImageSrc="/refer-earn/banner-pic.png"
                                              absoluteImageSrc="/refer-earn/eligibility.png"
                                              absoluteImageWidth={320}
                                              absoluteImageHeight={320}
                                            />
                <div className='flex flex-col justify-center items-center'>
                    <Documents />
                    <Description />
                </div>
                <Footer />
            </Nav>

        </div>
    )
}

export default page
