
import Documents from '@/components/check-loan-eligibility/Documents'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import React from 'react'
import Banner from '../common/Banner'
import Description from './Description'

const page = () => {
    return (
        <div>
            <Nav>
                <Banner title={<>Check Loan Eligibility</>}
                    description={<>Find out which student loans you're eligible for.</>}
                    imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/t5aunrdekoq53vipz5c0.svg"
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
