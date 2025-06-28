import React from 'react'

export default function Description({ description }: { description: string }) {
    return (
        <div className='md:text-sm text-xs font-light text-justify'>{description}</div>
    )
}
