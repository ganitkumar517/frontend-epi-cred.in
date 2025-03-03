import React from 'react'
import Banner from '../common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import TimeZone from './TimeZone'

const page = () => {
    return (
        <div>
            <Nav>
                <div className='home-page'>

                    <Banner
                        title={<>Time Zone Converter</>}
                        description={<>Convert time zones easily for global coordination.</>}
                        imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/j5m03ugjxty6drobnonb.svg"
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
