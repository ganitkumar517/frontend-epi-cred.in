'use client'
import React, { useState } from 'react'
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import BannerImage from '../../../public/image/banner.svg'
import Image from 'next/image'
import UnderLine from '../../../public/vectors/landingUnderline.svg'
import GiftIcon from '../../../public/price-spinner/giftIcon.gif'
import Spinner from '../../app/price-spinner/Spinner'
export default function LandingPage() {
    const [open, setOpen] = useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };
    const handleClose = () => {
        setOpen(false);
    };

    return (
        <div>
            <div className='bg-gradient-to-b from-[rgba(227,71,49,0.05)] to-[rgba(0,0,0,0.05)] h-[503px] pt-16 pl-24 flex justify-between mt-16'>
                <div >
                    <div className='relative'>
                        <h1 className='font-bold text-7xl w-[905px] '>Fund your study abroad dream in <span className='text-primary-300'>2 days</span></h1>
                        <Image src={UnderLine} className='absolute right-72 -bottom-12' />
                    </div>
                    <button className='bg-primary-300 p-4 rounded-10 mt-32'>Explore Best Loan Offers</button>
                </div>
                <Image src={BannerImage} />
                {!open &&
                    <div onClick={handleClickOpen}>
                        <Image src={GiftIcon} height={100} width={100} className='bg-[#FFD700] rounded-full fixed right-10 cursor-pointer h-[80px] w-[80px] z-[500000] shadow-2xl ' />
                    </div>
                }
            </div>
            <div>
                <Dialog
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="alert-dialog-title"
                    aria-describedby="alert-dialog-description"
                    maxWidth="100%"
                    className='z-[100001] rounded-3xl'
                >
                    <DialogContent className='h-full'  >
                        <Spinner />
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    )
}
