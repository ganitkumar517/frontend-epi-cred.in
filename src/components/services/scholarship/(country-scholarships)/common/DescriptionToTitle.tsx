import React from 'react'

export default function DescriptionToTitle({ description, title }: { description: string, title: string }) {
    return (
        <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
            {description} <span className='text-gradient'>  {title}</span>
        </h2>
    )
}
