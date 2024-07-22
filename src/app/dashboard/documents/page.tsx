import ValidationAndSuspense from '@/app/utils/ValidationAndSuspense'
import React from 'react'
import Documents from './Documents'
import SideBarNav from '../layout/SideBarNav'
import DashboardNav from '../layout/DashboardNav'

export default function page() {
    return (
        <ValidationAndSuspense path="/dashboard/documents">
            <SideBarNav>
                <DashboardNav />
                <Documents />
            </SideBarNav>
        </ValidationAndSuspense>

    )
}
