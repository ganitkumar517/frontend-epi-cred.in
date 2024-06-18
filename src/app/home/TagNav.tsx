import Image from 'next/image'
import React from 'react'
import CheckMark from '../../../public/image/checkMark.svg'
export default function TagNav({ startedText, endText }) {
    return (
        <div className='flex gap-2'>
            <Image src={CheckMark} />
            <span className='font-bold text-2xl text-base'>
                <span className='text-primary-300 mr-1'>{startedText}</span>
                {endText}
            </span>
        </div>
    )
}
