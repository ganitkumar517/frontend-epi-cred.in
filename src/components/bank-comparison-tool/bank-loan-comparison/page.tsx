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
                        imageSrc="/bank-logo/bank.svg"
                    />
                    <Loan_Comparison />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
