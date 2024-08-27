import React from 'react'
import Documents from './Documents'
import SideBarNav from '../layout/SideBarNav'
import DashboardNav from '../layout/DashboardNav'

export default function page() {
    return (
        <SideBarNav>
            <DashboardNav />
            <Documents />
        </SideBarNav>

    )
}
