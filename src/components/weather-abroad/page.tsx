import React from 'react'
import Banner from '../common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import WeatherZone from './WeatherZone';
import ToolBanner from '../common/ToolBanner';

const page = () => {
  return (
    <div>
      <Nav>
        <div className='home-page'>

         <ToolBanner
                                                title="WEATHER ABROAD"
                                                listItems={[
                                                  "Track current temperatures",
                                                  "Plan your wardrobe smartly",
                                                  "Know seasonal changes",
                                                  "Stay ready for climate shifts",
                                                ]}
                                                button1Text="Check Weather"
                                                rightImageSrc="/refer-earn/banner-pic.png"
                                                absoluteImageSrc="/refer-earn/weather.png"
                                                absoluteImageWidth={350}
                                                absoluteImageHeight={300}
                                              />
          <div>
            <WeatherZone />
          </div>

          <Footer />
        </div>
      </Nav>
    </div>
  )
}

export default page
