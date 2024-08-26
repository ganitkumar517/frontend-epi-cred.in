'use client'
import * as React from 'react';
import Box from '@mui/material/Box';
import Popper from '@mui/material/Popper';
import Fade from '@mui/material/Fade';
import CircleIcon from '@mui/icons-material/Circle';
import CloseIcon from '@mui/icons-material/Close';
import Image from 'next/image';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { notificationsData } from './constant'
export default function Notification({ children }: { children: any }) {
    const [open, setOpen] = React.useState(false);
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
        setOpen((previousOpen) => !previousOpen);
    };

    const canBeOpen = open && Boolean(anchorEl);
    const id = canBeOpen ? 'transition-popper' : undefined;

    return (
        <div>
            <div onClick={handleClick} className='cursor-pointer relative'>
                {children}
                <CircleIcon className='text-[#4479CE] !h-3 !w-3 absolute top-1/3' />
            </div>
            <Popper id={id} open={open} anchorEl={anchorEl} transition sx={{ zIndex: 50 }}>
                {({ TransitionProps }) => (
                    <Fade {...TransitionProps} timeout={350}>
                        <Box sx={{ px: 1, m: 2, bgcolor: '#FFFFFF', boxShadow: "0px 16px 32px 0px #4479CE29", width: '368px', height: "420px", borderRadius: '8px', overflowY: "scroll" }} className="scroll-hide">
                            <div className='flex items-center justify-between py-4 px-5 border-b-2 -mx-2 sticky top-0 bg-white'>
                                <span className='font-medium'>Notifications</span>
                                <div className='cursor-pointer' onClick={() => setOpen((previousOpen) => !previousOpen)}>
                                    <CloseIcon />
                                </div>
                            </div>
                            {notificationsData && notificationsData.length > 0 ?
                                <div>
                                    {notificationsData.map((notification, index) => (
                                        <div key={index} className="flex justify-between items-center py-4 px-3 cursor-pointer border-b hover:bg-neutral-50 -mx-2">
                                            <div className="flex items-center">
                                                <div className="mr-4 h-10 w-10 rounded-full border flex justify-center items-center p-2">
                                                    <Image src={notification.image} alt="Notification Avatar" width={24} height={24} className='notification-avatar' />
                                                </div>
                                                <div>
                                                    <h3 className='text-sm font-medium text-[#222529]'>{notification.title}</h3>
                                                    <div className='text-xs font-medium text-[#5A6474]'>
                                                        <p>{notification.description}</p>
                                                        <p>{notification.time}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center">
                                                {notification.newNotification &&
                                                    <CircleIcon className='text-[#4479CE] !h-3 !w-3 mr-2' />
                                                }
                                                <ArrowForwardIosIcon fontSize='small' className='text-[#5A6474]' />
                                            </div>
                                        </div>
                                    ))}
                                </div> :
                                <div className='text-center flex justify-center items-center flex-col h-[300px]'>
                                    <h3 className='text-sm font-medium text-[#222529] '>No New Notifications !</h3>
                                    <div className='text-xs font-medium text-[#5A6474]'>
                                        <p>Apply for services to get started !</p>
                                    </div>
                                </div>
                            }
                        </Box>
                    </Fade>
                )}
            </Popper>
        </div >
    );
}
