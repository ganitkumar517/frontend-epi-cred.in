import React from 'react'
import SideBarNav from '../../layout/SideBarNav'
import DashboardNav from '../../layout/DashboardNav'
import Accommodation from './Accommodation'

export default function page() {
    return (
        <SideBarNav>
            <DashboardNav />
            <Accommodation />
        </SideBarNav>
    )
}
