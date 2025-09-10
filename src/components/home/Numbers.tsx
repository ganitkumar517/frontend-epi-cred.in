import Image from 'next/image'
import React from 'react'

export default function Numbers() {

    const data = [
        {
            title: '150cr+',
            description: 'total loan amount disbursed',
            logo: '/icons/bank.webp'
        },
        {
            title: '600+',
            description: 'happy students worldwide',
            logo: '/icons/student.webp'
        },
        {
            title: '35+',
            description: 'countries where our students are',
            logo: '/icons/img.webp'
        },
        {
            title: '4.9★',
            description: 'ratings on Google',
            logo: '/icons/star.webp'
        }
    ]
    return (
        <div>
            <div className="px-4 lg:px-20 md:px-6 grid grid-cols-2 md:grid-cols-4 justify-between lg:gap-12 md:gap-9 gap-4 lg:py-12 md:py-9 py-6">
                {data.map((text, index) => (
                    <div
                        key={index}
                        className="p-5 bg-white rounded-3xl flex flex-col items-center text-black border border-[#F4B0FF]"
                        style={{
                            boxShadow: '0 4px 32px 0 rgba(68, 121, 206, 0.16)'
                        }}
                    >
                        <Image src={text.logo} alt={text.description + '-icon'} width={32} height={38} />
                        <p className='lg:text-3xl md:text-xl text-base text-blue-500 font-bold'>{text.title}</p>
                        <p className='lg:text-sm md:text-xs text-sm text-center'>{text.description}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
