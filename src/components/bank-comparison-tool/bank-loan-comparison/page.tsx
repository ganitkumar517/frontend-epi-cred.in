import React from 'react'
import Loan_Comparison from './bank-Loan_Comparison'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from '../../common/Banner'

export default function page() {
    return (
        <div>
            <Nav>
                <div className='home-page'>
                    <Banner title={<>Bank Comparison</>}
                        description={<>Compare loan offers from different banks.</>}
                        imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/h_320,w_320/tools/our-tools/cx2v61mecnuzerx9lehz.svg"
                    />
                    <Loan_Comparison />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
