import React from 'react'

export default function BlueAccordion({ title, description }: { title: string, description: any }) {
    return (
        <div className="overflow-hidden rounded-xl min-w-full bg-[#FDEFFF]">
            <div className="w-full text-left px-4 py-5 md:text-base text-sm font-semibold flex justify-between items-center rounded-t-xl text-white bg-[#4479CE] ">
                {title}
            </div>
            <div className="overflow-hidden max-h-full py-5 bg-[#F0F6FF] md:text-sm text-xs whitespace-pre-line px-4 rounded-xl rounded-t-none">
                {description}
            </div>
        </div>
    )
}
