import React from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from '../../components/common/Banner'
import InputValue from '../roi-calculator/InputValue'



export default function page() {
    return (
        <Nav>
            <div className='home-page'>
            <Banner title={<>Estimate Future Earnings</>}
                        description={<>Predict future earnings after completing your degree.</>}
                        imageSrc="/services/roi-calculator.svg"
                    />
               <InputValue/>
              
            </div>
            <Footer />
        </Nav>
    )
}

