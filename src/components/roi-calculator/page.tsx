import React from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from '../../components/common/Banner'
import InputValue from './InputValue'



export default function page() {
    return (
        <Nav>
            <div className='home-page'>
                <Banner title={<>ROI Calculator</>}
                    description={<>Determine the return on investment for your education</>}
                    imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/k23wbi6x6x9wnlobaj1y.svg"
                />
                <InputValue />

            </div>
            <Footer />
        </Nav>
    )
}

