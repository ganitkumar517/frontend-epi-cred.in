import ValidationAndSuspense from '@/app/utils/ValidationAndSuspense'
import React from 'react'
import Profile from './Profile'
import DashboardNav from '../layout/DashboardNav'
import SideBarNav from '../layout/SideBarNav'

export default function page() {
    return (
        <ValidationAndSuspense path='/dashboard/profile'>
            <SideBarNav>
                <DashboardNav />
                <Profile />
            </SideBarNav>
        </ValidationAndSuspense>
    )
}
