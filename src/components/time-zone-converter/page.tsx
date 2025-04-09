import React from 'react'
import Banner from '../common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import TimeZone from './TimeZone'
import ToolBanner from '../common/ToolBanner';

const page = () => {
    return (
        <div>
            <Nav>
                <div className='home-page'>

                <ToolBanner
                                       title="TIME ZONE CONVERTER"
                                       listItems={[
                                         "Check real-time differences",
                                         "Plans calls with family easily",
                                         "Perfect for interviews & classes",
                                         "Avoid missing deadlines",
                                       ]}
                                       button1Text="Convert Time"
                                       rightImageSrc="/refer-earn/banner-pic.png"
                                       absoluteImageSrc="/refer-earn/time.png"
                                       absoluteImageWidth={350}
                                       absoluteImageHeight={300}
                                     />
                    <div>
                        <TimeZone />
                    </div>

                    <Footer />
                </div>
            </Nav>
        </div>
    )
}

export default page
