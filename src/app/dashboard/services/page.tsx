import ValidationAndSuspense from '@/app/utils/ValidationAndSuspense'
import React from 'react'
import SideBarNav from '../layout/SideBarNav'
import DashboardNav from '../layout/DashboardNav'
import Services from './Services'

export default function page() {
    return (
        <ValidationAndSuspense path="/dashboard/services">
            <SideBarNav>
                <DashboardNav />
                <Services />
            </SideBarNav>
        </ValidationAndSuspense>
    )
}
