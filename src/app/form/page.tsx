'use client'
import Counselling from '@/components/common/forms/loan-terms/APREducationLoanForm'
import Nav from '@/components/common/Nav'
import React from 'react'

export default function page() {
    return (
        <Nav>
            <div>
                <Counselling onClickName={'counselling pop-up form'} />
            </div>
        </Nav>
    )
}
