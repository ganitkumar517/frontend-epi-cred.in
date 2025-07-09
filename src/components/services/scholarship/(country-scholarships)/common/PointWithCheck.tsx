import React from 'react'
import CheckIcon from '@mui/icons-material/Check';

export default function PointWithCheck({ description }: { description: any }) {
    return (
        <div className="flex items-start gap-2">
            <span className=" bg-[#0066FF] text-white w-5 h-5 mt-0.5 flex items-center justify-center rounded-full">
                <CheckIcon style={{ fontSize: '16px' }} className='w-5 h-4' />
            </span>
            <p className="text-xs md:text-sm font-light pl-2">
                <p className='text-xs md:text-sm font-light'>{description}</p>
            </p>
        </div>)
}
