import React from 'react'
import SideBarNav from './layout/SideBarNav'
import DashboardNav from './layout/DashboardNav'
import Dashboard from './Dashboard'

export default function page() {
    return (
        <SideBarNav>
            <DashboardNav />
            <Dashboard />
        </SideBarNav>
    )
}
