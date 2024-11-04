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
                        imageSrc="/services/roi-calculator.svg"
                    />
               <InputValue/>
              
            </div>
            <Footer />
        </Nav>
    )
}

