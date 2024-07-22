'use client'
import React, { useState } from 'react'
import { sideBarRoute } from './sidebarRoute';
import Image from 'next/image';
import Logo from '../../../../public/dashboard/mobile-logo.svg'
import LogoutIcon from '../../../../public/dashboard/logout.svg'
import { useRouter } from 'next/navigation';
import { useLocation, useNavigate } from 'react-router-dom';

export default function SideBarNav({ children }: { children: React.ReactNode }) {
    const [userRole, setUserRole] = useState('User');
    const router = useRouter()
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <div className='flex'>
            <div className="fixed top-6 bottom-6 w-56 flex flex-col justify-between items-center px-10 py-12 rounded-3xl text-[#FFFFFF80]" style={{ background: "linear-gradient(180deg, #390342 0%, #021339 100%)", marginLeft: "32px" }}>
                <div className='flex gap-10 flex-col'>
                    <div className='w-32 h-32 rounded-[32px] bg-white flex justify-center items-center'>
                        <Image src={Logo} alt='logo' />
                    </div>
                    <div className='gap-6 flex flex-col justify-center'>
                        {sideBarRoute
                            .filter(({ roles }) => roles.includes(userRole))
                            .map((route, idx) => (
                                <button
                                    key={idx}
                                    className={`flex items-center gap-2 hover:text-white ${location.pathname === route.path ? 'text-white' : ''}`}
                                    onClick={() => {
                                        navigate(route.path)
                                        window.location.reload()
                                    }}
                                >
                                    <Image src={route.icon} alt='icons' width={20} height={20} className='text-[#FFFFFF80]' />
                                    {route.name}
                                </button>
                            ))}
                    </div>
                </div>
                <div className='flex justify-start w-full text-[#FFFFFF80] gap-2 pl-2'>
                    <Image src={LogoutIcon} alt='icons' width={20} height={20} className='text-[#FFFFFF80]' />
                    Logout
                </div>
            </div>
            <div className='flex-grow ml-80 mt-6'>
                {children}
            </div>
        </div>
    )
}