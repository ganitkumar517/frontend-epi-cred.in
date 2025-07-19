'use client'
import Counselling from '@/components/common/forms/services/TravelInsuranceServiceForm'
import Nav from '@/components/common/Nav'
import React from 'react'

export default function page() {
    return (
        <Nav>
            <div>
                <Counselling isShow={true} onClose={function (formSubmitted: boolean): void {
                    throw new Error('Function not implemented.')
                }} prize={"Cost of living Germany"} leadBySource={''} onClickName={''} />
            </div>
        </Nav>
    )
}
