import ValidationAndSuspense from '@/app/utils/ValidationAndSuspense'
import React from 'react'
import SideBarNav from '../../layout/SideBarNav'
import DashboardNav from '../../layout/DashboardNav'
import Accommodation from './Accommodation'

export default function page() {
    return (
        <ValidationAndSuspense path="/dashboard/services/accommodation">
            <SideBarNav>
                <DashboardNav />
                <Accommodation />
            </SideBarNav>
        </ValidationAndSuspense>
    )
}
