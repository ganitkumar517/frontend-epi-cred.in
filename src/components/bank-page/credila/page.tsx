import React from 'react'
import Nav from '@/components/common/Nav'
import BankBanner from '@/components/common/BankBanner'
import Footer from '@/components/common/Footer'
import Introduction from './Introduction'
import Benefits from './Benefits'
import Eligibility from './Eligibility'
import Emi from './Emi'
import Faq from './Faq'
import ToolService from '../avanse/ToolService'
import MajorBenefits from './MajorBenefits'

const Page = () => {
    return (
        <div>
            <Nav>
                {/* Bank Banner section*/}
                <BankBanner
                    bgColor='#154685'
                    textColor='#154685'
                    title="Credila Education Loan"
                    descriptionColor='#3A3A3A'
                    logoSrc='/bank-logo/credila.svg'
                    logoAlt='Credila'
                    interestRate="Starting from 10.50%"
                    serviceCharge="No Cost"
                    marginMoney="NIL"
                />

                <Introduction />
                {/* <Benefits /> */}
                <MajorBenefits />
                <Eligibility />
                <Emi />
                <Faq />
                <Footer />
            </Nav>
        </div>
    )
}

export default Page