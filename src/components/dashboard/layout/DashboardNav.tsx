'use client'
import React, { useEffect, useState } from 'react'
import BellIcon from '../../../../public/dashboard/bell-ringing.svg'
import Image from 'next/image'
import Notification from './Notification'
import { jwtDecode } from "jwt-decode";
import { useRouter } from 'next/navigation'
import { getAccessToken, getProfilePic, logOut } from '@/utils'
import ProfilePic from '../../../../public/dashboard/profile-pic.jpeg';
import Popper from '@mui/material/Popper';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import { Box } from '@mui/material'

interface JwtPayload {
    sub: string;
    name: string;
    email: string;
}

export default function DashboardNav() {
    const [profile, setProfile] = useState<JwtPayload | null>(null);
    const router = useRouter();
    const [profilePic, setProfilePic] = useState<string | null>();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [open, setOpen] = useState<boolean | null>(false);

    useEffect(() => {
        setProfilePic(getProfilePic())
        const storedProfile = getAccessToken();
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

    const handleProfileMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
        setOpen(true)
    };

    const handleProfileMouseLeave = () => {
        setAnchorEl(null);
        setOpen(false)
    };

    const handleLogout = () => {
        logOut()
    };
    const id = open !== null ? `spring-popper-${open}` : undefined;

    return (
        <div className='flex items-center justify-between pr-8'>
            <input type='text' className='w-[400px] bg-white rounded-3xl p-2 px-4' placeholder='Search' style={{ boxShadow: "8px 8px 48px 8px #00000014" }}></input>
            <div className='flex gap-6 items-center'>
                <div
                    className='flex gap-2 items-center cursor-pointer'
                    onMouseEnter={handleProfileMouseEnter}
                    onMouseLeave={handleProfileMouseLeave}
                >
                    <div className='overflow-hidden w-10 h-10 rounded-full border-4 border-[#02347D]' style={{ boxShadow: "8px 8px 48px 8px #0000003D" }}>
                        <Image src={profilePic || ProfilePic} alt='profile' width={40} height={40} className='object-covers' />
                    </div>
                    <div>
                        <p className='font-bold'>{profile?.name}</p>
                        <p className='text-[#00000080] text-xs'>{profile?.email}</p>
                    </div>

                    <Popper
                        id={id}
                        open={open || false}
                        anchorEl={anchorEl}
                        transition
                        sx={{ zIndex: 50 }}
                    >
                        {({ TransitionProps }) => (
                            <Fade {...TransitionProps} timeout={350}>
                                <Box sx={{ p: 1, m: 2, bgcolor: '#FFFFFF', boxShadow: "0px 16px 32px 0px #4479CE29", borderRadius: '16px', display: 'flex', flexDirection: 'column', width: '200px' }} >
                                    <button
                                        className="!py-2 hover:bg-gray-200 text-[#3A3A3A] rounded-lg font-bold"
                                        onClick={() => router.push('/dashboard/profile')}
                                    >
                                        Profile
                                    </button>
                                    <button
                                        className="!py-2 hover:bg-gray-200 text-[#3A3A3A] rounded-lg font-bold"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>
                                </Box>
                            </Fade>
                        )}
                    </Popper>
                </div>
                <Notification>
                    <Image src={BellIcon} alt='icon' />
                </Notification>
            </div>
        </div >
    )
}
