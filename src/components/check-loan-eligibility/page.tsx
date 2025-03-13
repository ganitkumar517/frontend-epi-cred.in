
import Documents from '@/components/check-loan-eligibility/Documents'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import React from 'react'
import Banner from './Banner'
import Description from './Description'

const page = () => {
    return (
        <div>
            <Nav>
                <Banner />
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
