import ValidationAndSuspense from '@/app/utils/ValidationAndSuspense'
import React from 'react'
import TrackServices from './TrackServices'
import SideBarNav from '../layout/SideBarNav'
import DashboardNav from '../layout/DashboardNav'

export default function page() {
    return (
        <ValidationAndSuspense path='/dashboard/track-services'>
            <SideBarNav>
                <DashboardNav />
                <TrackServices />
            </SideBarNav>
        </ValidationAndSuspense>

    )
}
