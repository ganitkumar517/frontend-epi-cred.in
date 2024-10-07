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
                        title={<>Weather Abroad</>}
                        description={<>This is a Weather Abroad tool which converts the weather of one city to another.</>}
                        imageSrc="/tools/time-zone.svg"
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
