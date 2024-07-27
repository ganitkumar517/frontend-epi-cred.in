import React from 'react'
import BellIcon from '../../../../public/dashboard/bell-ringing.svg'
import Image from 'next/image'
import Notification from './Notification'
export default function DashboardNav() {
    return (
        <div className='flex items-center justify-between pr-8'>
            <input type='text' className='w-[400px] bg-white rounded-3xl p-2 px-4' placeholder='Search' style={{ boxShadow: "8px 8px 48px 8px #00000014" }}></input>
            <div className='flex gap-6 items-center'>
                <div className='flex gap-2 items-center'>
                    <div className='w-10 h-10 rounded-full border-4 border-purple-500' style={{ boxShadow: "8px 8px 48px 8px #0000003D" }}></div>
                    <div>
                        <p className='font-bold'>rahul sharma</p>
                        <p className='text-[#00000080] text-xs'>rahulsharma12@gmail.com</p>
                    </div>
                </div>
                <Notification>
                    <Image src={BellIcon} alt='icon' />
                </Notification>
            </div>
        </div >
    )
}
