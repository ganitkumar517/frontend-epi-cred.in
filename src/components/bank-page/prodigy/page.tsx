'use client'

import BankBanner from '@/components/common/BankBanner'
import Nav from '@/components/common/Nav'
import React from 'react'
import Footer from '@/components/common/Footer'
import History from '@/components/services/common/History'
import CountryCard from '@/components/services/abroad-loan/Country'
import OurServices from '@/components/services/abroad-loan/OurServices'


const page = () => {
    return (
        <div>
            <Nav>
                <BankBanner
                    bgColor="#443FFE"
                    textColor="#1D196E"
                    title="LeapFinance Education Loan"
                    descriptionColor="#000000"
                    logoSrc="/bank-logo/leap.png"
                    logoAlt="leap"
                    interestRate="Starting from 8.45%"
                    serviceCharge="Free of Cost"
                    marginMoney="Nill"
                />
                <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 mt-16'>Prodigy Finance is a London-based financial technology firm that provides education loans to international postgraduate students. It was founded in 2007 by Cameron Stevens and two of his fellow INSEAD MBA class members. The firm was created to assist high-potential students who aspire to study abroad, particularly in highly ranked schools, with their financing issues.</p>
                <History
                    heading="Types of Education Loans   "
                    highlight=" Offered by Leap Finance"
                    description1=""
                    description2="Leap Finance provides both collateral and non-collateral loans. You can get flexible non-collateral options here as Leap Finance believes in investing in an applicant’s future potential not in the accumulated wealth and assets. Leap Finance aims to simplify overseas education financing and make it convenient for Indian students by combining professional guidance with a seamless online loan process. "
                />

                <History
                    heading="How Do You Calculate EMI for Your    "
                    highlight=" Leap Education Loan?"
                    description1=""
                    description2="Hi! Do you want to know what you will have to pay every month for your Leap Finance education loan? Don't fret. We've got you covered! Just use our simple Loan EMI Calculator to get a good estimate of your monthly outgo. If you're sealing your budget or simply want to know the numbers, our calculator will provide you with the answer in seconds. Click the link below and plan smart today! Loan EMI Calculator card "
                />
                <OurServices />
                <CountryCard />
                <Footer />
            </Nav>
        </div>
    )
}

export default page
