import ValidationAndSuspense from '@/app/utils/ValidationAndSuspense'
import React from 'react'
import SideBarNav from '../layout/SideBarNav'
import DashboardNav from '../layout/DashboardNav'
import Tools from './Tools'

export default function page() {
    return (
        <ValidationAndSuspense path="/dashboard/tools">
            <SideBarNav>
                <DashboardNav />
                <Tools />
            </SideBarNav>
        </ValidationAndSuspense>
    )
}
