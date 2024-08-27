import React from 'react'
import SideBarNav from '../layout/SideBarNav'
import DashboardNav from '../layout/DashboardNav'
import Services from './Services'

export default function page() {
    return (
        <SideBarNav>
            <DashboardNav />
            <Services />
        </SideBarNav>
    )
}
