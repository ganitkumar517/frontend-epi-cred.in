'use client';

import { Add } from '@mui/icons-material'
import Image from 'next/image';
import React from 'react'
import IndianFlag from '../../../public/icons/indian-flag.svg'
const ContactUs = () => {

    const openGoogleCalendar = () => {
        const eventTitle = 'EpiCred | Education loan Webinar';
        const startDate = '20230915T090000Z';
        const endDate = '20230915T100000Z';
        const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${startDate}/${endDate}`;

        window.open(googleCalendarUrl, '_blank');
    };


    return (
        <div className='py-10 relative flex flex-col items-center my-36 mt-80 lg:mt-36'>
            <div className=' absolute lg:-top-16 -top-72 md:-top-44 px-2 lg:px-20'>
                <div className='bg-white px-14 rounded-xl pb-10 w-full flex justify-center items-center p-3 gap-12 mt-8 border-2 border-blue-700'>
                    <div className='flex gap-6 flex-col lg:flex-row items-center'>
                        <p className='text-3xl text-[#101828] text-center'>Contact us today to schedule a session and start living the life you want.</p>
                        <form className="max-w-sm mx-auto ">
                            <p>Mobile Number </p>
                            <div className="flex items-center ">
                                <button id="dropdown-phone-button" data-dropdown-toggle="dropdown-phone" className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-4 gap-1 text-sm font-medium text-center text-gray-900  border border-gray-300 rounded-l-full  " type="button">
                                    <Image src={IndianFlag} alt='indian-flag' />
                                    +91
                                </button>
                                <label className="mb-2 text-sm font-medium text-gray-900 sr-only " htmlFor="phone-input">Phone number:</label>
                                <div className="relative w-full">
                                    <input type="phone" id="phone-input" className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-gray-50 rounded-e-full border-s-0 border border-gray-300 outline-none" required />
                                </div>
                            </div>
                        </form>
                        <div>
                            <button
                                className="shin bg-custom-effect p-2 w-[180px] rounded-full mt-6  text-white font-bold   hover:scale-105 transition-custom"
                            >
                                Register
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className='bg-[#02347D] w-full pt-10'>
                <div className='flex justify-between flex-col-reverse lg:flex-row py-20 lg:px-36 px-4 mt-8 gap-4'>
                    <div className='text-white '>
                        <h1 className='text-6xl mb-2'>Friday, 19th March</h1>
                        <p className='font-semibold pb-2 px-1 mb-2'>5:00 PM (IST)</p>
                        <div className="relative inline-block">
                            <button
                                className='flex gap-1 text-white bg-[#02347D] border border-white p-1 text-center rounded-full w-[150px]'
                                onClick={openGoogleCalendar}
                            >
                                <Add />
                                <p>Add Calendar</p>
                            </button>
                        </div>
                    </div>
                    <div className='text-white '>
                        <h1 className='text-6xl mb-2'>Online on Zoom</h1>
                        <p className=''>Link will be shared before the event</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactUs
