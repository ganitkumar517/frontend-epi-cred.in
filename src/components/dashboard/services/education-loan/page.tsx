import React from 'react'
import SideBarNav from '../../layout/SideBarNav'
import DashboardNav from '../../layout/DashboardNav'
import EducationLoanForm from './EducationLoanForm'

export default function page() {
    return (
        <SideBarNav>
            <DashboardNav />
            <EducationLoanForm />
        </SideBarNav>
    )
}
