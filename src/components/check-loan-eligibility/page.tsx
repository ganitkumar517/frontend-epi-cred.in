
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
                    description={<>This is just an sop generator which generates the <br />SOP for the users.</>}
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
