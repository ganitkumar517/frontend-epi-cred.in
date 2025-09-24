'use client'
import AbroadEducationServiceForm from '@/components/common/forms/services/AbroadEducationServiceForm'
import BlockedAccountServiceForm from '@/components/common/forms/services/BlockedAccountServiceForm'
import DomesticEducationServiceForm from '@/components/common/forms/services/DomesticEducationLoanForm'
import ForexCardServiceForm from '@/components/common/forms/services/ForexCardServiceForm'
import GICServiceForm from '@/components/common/forms/services/GICServiceForm'
import TravelInsuranceServiceForm from '@/components/common/forms/services/TravelInsuranceServiceForm'
import UsCreditCardServiceForm from '@/components/common/forms/services/UsCreditCardServiceForm'
import React from 'react'

export default function page() {
    return (
        <div>
            <UsCreditCardServiceForm onClickName='' />
        </div>
    )
}
