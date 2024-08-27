'use client'
import React, { useEffect, useState } from 'react'
import BellIcon from '../../../../public/dashboard/bell-ringing.svg'
import Image from 'next/image'
import Notification from './Notification'
import { jwtDecode } from "jwt-decode";
import { useRouter } from 'next/navigation'

interface JwtPayload {
    sub: string;
    name: string;
    email: string;
}

export default function DashboardNav() {
    const [profile, setProfile] = useState<JwtPayload | null>(null);
    const router = useRouter();
    useEffect(() => {
        const storedProfile = localStorage.getItem('token');
        if (storedProfile) {
            try {
                const decoded: JwtPayload = jwtDecode(storedProfile);
                setProfile(decoded);
            } catch (error) {
                router.push('/')
                console.error('Error decoding JWT:', error);
            }
        }
    }, []);

    return (
        <div className='flex items-center justify-between pr-8'>
            <input type='text' className='w-[400px] bg-white rounded-3xl p-2 px-4' placeholder='Search' style={{ boxShadow: "8px 8px 48px 8px #00000014" }}></input>
            <div className='flex gap-6 items-center'>
                <div className='flex gap-2 items-center'>
                    <div className='w-10 h-10 rounded-full border-4 border-purple-500' style={{ boxShadow: "8px 8px 48px 8px #0000003D" }}></div>
                    <div>
                        <p className='font-bold'>{profile?.name}</p>
                        <p className='text-[#00000080] text-xs'>{profile?.email}</p>
                    </div>
                </div>
                <Notification>
                    <Image src={BellIcon} alt='icon' />
                </Notification>
            </div>
        </div >
    )
}
