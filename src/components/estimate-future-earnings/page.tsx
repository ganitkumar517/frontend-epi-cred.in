import React from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from '../../components/common/Banner'
import InputValue from './InputValue'



export default function page() {
    return (
        <Nav>
            <div className='home-page'>
                <Banner title={<>Estimate Future Earnings</>}
                    description={<>Predict future earnings after completing your degree.</>}
                    imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/ru56jofa300126fxdp0i.svg"
                />
                <InputValue />
            </div>
            <Footer />
        </Nav>
    )
}

