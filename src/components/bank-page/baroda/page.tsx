
import React from 'react'
import Nav from '@/components/common/Nav'
import BankBanner from '@/components/common/BankBanner'
import Footer from '@/components/common/Footer'

const Page = () => {
    return (
        <div>
            <Nav>
                <BankBanner
                    bgColor='#E65E21'
                    textColor='#E65E21'
                    title="BOB Bank Education Loan"
                    descriptionColor='#000000'
                    logoSrc='/bank-logo/credila.svg'
                    logoAlt='Bank of Baroda'
                    interestRate="Starting from 9.45%"
                    serviceCharge="Free of Cost"
                    marginMoney="7%"
                />
                <div className='lg:px-20 md:px-10 px-4'>

                </div>
                <p></p>


                {/* <Faq /> */}
                <Footer />
            </Nav>
        </div>
    )
}

export default Page



