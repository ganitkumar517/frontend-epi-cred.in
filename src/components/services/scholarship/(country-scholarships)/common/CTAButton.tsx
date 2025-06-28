import React from 'react'

export default function CTAButton({ description, buttonText, onClick }: { description: string, buttonText: string, onClick: () => void }) {
    return (
        <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
            <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                {description}
            </p>

            <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg' onClick={onClick}>
                <p className='font-bold text-center text-gradient'>
                    {buttonText}
                </p>
            </button>
        </div>
    )
}
