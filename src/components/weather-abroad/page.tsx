import React from 'react'
import Banner from '../common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import WeatherZone from './WeatherZone';

const page = () => {
  return (
    <div>
      <Nav>
        <div className='home-page'>

          <Banner
            title={<>Weather Abroad</>}
            description={<>Check weather conditions in your destination country.</>}
            imageSrc="/tools/weather-abroad.svg"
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
