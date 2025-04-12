import React from 'react'
import ValidationAdmin from '../../layout/ValidateAdmin'
import SideBarNav from '../../layout/SideBarNav'
import AgentStudentList from './AgentStudentList'

export default function page() {
    return (
        <div>
            <ValidationAdmin>
                <SideBarNav>
                    <AgentStudentList />
                </SideBarNav>
            </ValidationAdmin>
        </div>
    )
}
