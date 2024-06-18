'use client'
import Image from 'next/image'
import React from 'react'
import Logo from '../../../public/image/Logo.svg'

export default function Nav({ children }) {
    return (
        <div>
            <div className='flex justify-between px-24 py-4 bg-[#FFFFFF] shadow-custom fixed top-0 left-0 right-0 z-[50000]'>
                <div>
                    <Image src={Logo} />
                </div>
                <div className='flex items-center gap-12'>
                    <nav >
                        <ul className='flex gap-16 font-bold text-base'>
                            <li >Our Services</li>
                            <li >Tools</li>
                            <li >Resources</li>
                            <li >Loans</li>
                            <li >Contact</li>
                        </ul>
                    </nav>
                    <button className='px-4 py-2 bg-primary-300 rounded-10 text-white'>
                        Apply Now
                    </button>
                </div>
            </div >
            {children}
        </div >
    )
}
