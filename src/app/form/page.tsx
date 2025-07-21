'use client'
import Counselling from '@/components/common/forms/lenders/TataBankLenderForm'
import Nav from '@/components/common/Nav'
import React from 'react'

export default function page() {
    return (
        <Nav>
            <div>
                <Counselling isShow={true} onClose={function (formSubmitted: boolean): void {
                    throw new Error('Function not implemented.')
                }} onClickName={'counselling pop-up form'} />
            </div>
        </Nav>
    )
}
