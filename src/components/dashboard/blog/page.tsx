'use client'

import React from 'react'
import SideBarNav from '../layout/SideBarNav'
import DashboardNav from '../layout/DashboardNav'
import BlogDashboard from './BlogDashBoard'
import BlogTable from './BlogTable'
import CreateIcon from '@mui/icons-material/Create';
import { useRouter } from 'next/navigation'

export default function page() {
    const router = useRouter()
    return (
        <SideBarNav>
            <DashboardNav />
            <BlogDashboard/>
            <div className='flex gap-20'>
            <BlogTable />
            <button onClick={() => router.push('/blog/create')} className=" flex items-center justify-evenly shin bg-custom-effect p-2 w-[160px] h-[40px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom">
            <CreateIcon/> Write a Blog
            </button>
            </div>
        </SideBarNav>

    )
}

