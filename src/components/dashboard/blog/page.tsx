'use client'

import React from 'react'
import SideBarNav from '../layout/SideBarNav'
import DashboardNav from '../layout/DashboardNav'
import BlogDashboard from './BlogDashBoard'
import BlogTable from './BlogTable'
import CreateIcon from '@mui/icons-material/Create';
import { useRouter } from 'next/navigation'
import { useGetOverviewDataQuery } from '@/store/api/blogApi'

export default function page() {
    const router = useRouter()
    const { data: overviewData, isLoading } = useGetOverviewDataQuery(null);

    return (
        <SideBarNav>
            <DashboardNav />
            <BlogDashboard overviewData={overviewData} />
            <div className='flex gap-20'>
                <BlogTable />
                <button disabled={!overviewData} onClick={() => window.location.href = '/dashboard/blog/create'} className={`flex items-center justify-evenly shin  p-2 w-[160px] h-[40px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom ${!overviewData ? 'bg-neutral-400' : 'bg-custom-effect'}`}>
                    <CreateIcon /> Write a Blog
                </button>
            </div>
        </SideBarNav>

    )
}

