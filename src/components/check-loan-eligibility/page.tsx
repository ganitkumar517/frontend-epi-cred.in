
import Banner from '@/components/check-loan-eligibility/Banner'
import Documents from '@/components/check-loan-eligibility/Documents'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import React from 'react'

const page = () => {
    return (
        <div>
            <Nav>
                <Banner />
                <div className='flex flex-col justify-center items-center'>
                    <Documents />
                </div>
                <Footer />
            </Nav>

        </div>
    )
}

export default page
