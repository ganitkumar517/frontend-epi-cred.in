import React from 'react'

export default function TitleToDescription({ title, description }: { title: string, description: string }) {
    return (
        <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
            <span className='text-gradient'>  {title}</span> {description}
        </h2>
    )
}
