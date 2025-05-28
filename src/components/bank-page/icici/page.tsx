import React from 'react'
import Nav from '@/components/common/Nav'
import BankBanner from '@/components/common/BankBanner'
import Footer from '@/components/common/Footer'
import Introduction from './Introduction'


const Page = () => {
    return (
        <div>
            <Nav>
                <BankBanner
                    bgColor='#FD8D0C'
                    textColor='#0B314C'
                    title="ICICI Bank Education Loan"
                    descriptionColor='#000000'
                    logoSrc='/bank-logo/bob.svg'
                    logoAlt='Bank of Baroda'
                    interestRate="Starting from 9.50%"
                    serviceCharge="Free of Cost"
                    marginMoney="7%"
                />
                <div className='flex flex-col gap-12 mt-12 '>
                    <Introduction />

                </div>



                {/* <Faq /> */}
                <Footer />
            </Nav>
        </div>
    )
}

export default Page



