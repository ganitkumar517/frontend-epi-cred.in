import React from 'react'
import ValidationAndSuspense from '../../app/utils/ValidationAndSuspense'
import SideBarNav from './layout/SideBarNav'
import DashboardNav from './layout/DashboardNav'
import Dashboard from './Dashboard'

export default function page() {
    return (
        <ValidationAndSuspense path="/dashboard">
            <SideBarNav>
                <DashboardNav />
                <Dashboard />
            </SideBarNav>
        </ValidationAndSuspense>
    )
}
