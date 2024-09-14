import React from 'react'
import TrackServices from './TrackServices'
import SideBarNav from '../layout/SideBarNav'
import DashboardNav from '../layout/DashboardNav'

export default function page() {
    return (
        <SideBarNav>
            <DashboardNav />
            <TrackServices />
        </SideBarNav>

    )
}
