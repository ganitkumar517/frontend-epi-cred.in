import React from 'react'
import Profile from './Profile'
import DashboardNav from '../layout/DashboardNav'
import SideBarNav from '../layout/SideBarNav'

export default function page() {
    return (
        <SideBarNav>
            <DashboardNav />
            <Profile />
        </SideBarNav>
    )
}
