import ValidationAndSuspense from '@/app/utils/ValidationAndSuspense'
import React from 'react'
import SideBarNav from '../../layout/SideBarNav'
import DashboardNav from '../../layout/DashboardNav'
import EducationLoanForm from './EducationLoanForm'

export default function page() {
    return (
        <ValidationAndSuspense path="/dashboard/services/education-loan">
            <SideBarNav>
                <DashboardNav />
                <EducationLoanForm />
            </SideBarNav>
        </ValidationAndSuspense>
    )
}
