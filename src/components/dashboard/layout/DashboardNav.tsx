'use client'
import React, { useEffect, useState } from 'react'
import BellIcon from '../../../../public/dashboard/bell-ringing.svg'
import Image from 'next/image'
import Notification from './Notification'
import { useRouter } from 'next/navigation'
import { getAccessToken, getProfilePic, logOut } from '@/utils'
import ProfilePic from '../../../../public/dashboard/profile-pic.svg';
import Popper from '@mui/material/Popper';
import Fade from '@mui/material/Fade';
import { Box, Dialog, DialogTitle, Button } from '@mui/material';
import { useGetUserProfileDetailQuery } from '@/store/api/dashboardApi'

export default function DashboardNav() {
    const router = useRouter();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [open, setOpen] = useState<boolean | null>(false);
    const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
    const { data: profileData, isLoading } = useGetUserProfileDetailQuery(null);

    useEffect(() => {
        if (profileData !== undefined && (!profileData?.isPhoneverified || !profileData?.isEmailverified)) {
            window.location.href = `/verify?userId=${profileData?._id}&isPhoneverified=${profileData?.isPhoneverified}&isEmailverified=${profileData?.isEmailverified}`
        }
    }, [profileData])

    const handleProfileMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
        setOpen(true)
    };

    const handleProfileMouseLeave = () => {
        setAnchorEl(null);
        setOpen(false)
    };

    const handleLogoutClick = () => {
        setLogoutDialogOpen(true);
    };

    const handleLogoutConfirm = () => {
        logOut();
        setLogoutDialogOpen(false);
    };

    const handleLogoutCancel = () => {
        setLogoutDialogOpen(false);
    };

    const id = open !== null ? `spring-popper-${open}` : undefined;

    return (
        <div className='lg:flex items-center justify-between pr-8 hidden '>
            <input type='text' className='w-[400px] bg-white rounded-3xl p-2 px-4' placeholder='Search' style={{ boxShadow: "8px 8px 48px 8px #00000014" }}></input>
            <div className='flex gap-6 items-center'>
                <div
                    className='flex gap-2 items-center cursor-pointer'
                    onMouseEnter={handleProfileMouseEnter}
                    onMouseLeave={handleProfileMouseLeave}
                >
                    <div className='overflow-hidden w-10 h-10 rounded-full border-4 border-[#02347D] flex justify-center items-center' style={{ boxShadow: "8px 8px 48px 8px #0000003D" }}>
                        <Image src={profileData?.profilePicUrl || ProfilePic} alt='profile' width={40} height={40} />
                    </div>
                    <div>
                        <p className='font-bold'>{profileData?.name}</p>
                        <p className='text-[#00000080] text-xs'>{profileData?.email}</p>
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
                                        onClick={handleLogoutClick}
                                    >
                                        Logout
                                    </button>
                                </Box>
                            </Fade>
                        )}
                    </Popper>
                </div>
            </div>
            <Dialog
  open={logoutDialogOpen}
  onClose={handleLogoutCancel}
  className="rounded-2xl"
  style={{ boxShadow: "0px 8px 12px 4px rgba(59, 101, 245, 0.30)" }}
>
  <DialogTitle className="sm:w-[500px] w-[300px] py-8">
    Are you sure you want to log out?
  </DialogTitle>
  <div className="flex justify-between items-center px-7 py-6">
    <button
      className="shin bg-custom-effect p-2 w-[150px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
      onClick={handleLogoutConfirm}
    >
      Yes
    </button>
    <button
      className="shin bg-white border-gradient p-2 w-[150px] rounded-lg font-bold hover:scale-105 transition-custom"
      onClick={handleLogoutCancel}
    >
      <div className="text-gradient">Discard</div>
    </button>
  </div>
</Dialog>

        </div>
    )
}
