
import Documents from '@/components/check-loan-eligibility/Documents'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import React from 'react'
import Banner from '../common/Banner'

const page = () => {
    return (
        <div>
            <Nav>
                <Banner title={<>Check Loan Eligibility</>}
                    description={<>Find out which student loans you're eligible for.</>}
                    imageSrc="/tools/check-loan.svg"
                />
                <div className='flex flex-col justify-center items-center'>
                    <Documents />
                </div>
                <Footer />
            </Nav>

        </div>
    )
}

export default page
