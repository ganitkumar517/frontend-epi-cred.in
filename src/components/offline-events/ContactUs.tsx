import React from 'react'
import IndianFlag from '../../../public/icons/indian-flag.svg'
import Image from 'next/image'

const ContactUs = () => {
    return (
        <div className='px-10 mt-20'>
            <div className='bg-white px-14 rounded-xl pb-10 w-full flex justify-center items-center p-3 gap-12 mt-8 border-2 border-blue-700'>
                <div className='flex gap-6 flex-col lg:flex-row items-center'>
                    <p className='text-2xl text-[#101828] text-gradient text-justify'>Contact us today to schedule a session and start living the life you want.</p>
                    <form className="max-w-sm mx-auto ">
                        <p>Mobile Number </p>
                        <div className="flex items-center w-64 md:w-auto lg:w-64 xl:w-auto">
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
    )
}

export default ContactUs
