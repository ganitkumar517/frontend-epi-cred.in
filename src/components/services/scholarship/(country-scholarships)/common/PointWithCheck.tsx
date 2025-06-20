import React from 'react'
import CheckIcon from '@mui/icons-material/Check';

export default function PointWithCheck({ description }: { description: any }) {
    return (
        <div className="flex items-start gap-2">
            <span className="mt-1 bg-[#0066FF] text-white w-5 h-5 flex items-center justify-center rounded-full p-1">
                <CheckIcon style={{ fontSize: '16px' }} />
            </span>
            <p className="text-xs md:text-sm font-light pl-4">
                <p className='text-xs md:text-sm font-light'>{description}</p>
            </p>
        </div>)
}
