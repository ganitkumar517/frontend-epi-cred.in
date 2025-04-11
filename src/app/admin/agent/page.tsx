import React from 'react'
import ValidationAdmin from '../layout/ValidateAdmin'
import SideBarNav from '../layout/SideBarNav'
import Agent from './Agent'

export default function page() {
    return (
        <div>
            <ValidationAdmin>
                <SideBarNav>
                    <Agent />
                </SideBarNav>
            </ValidationAdmin>
        </div>
    )
}
