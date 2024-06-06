import React from 'react'

export default function RatingSection({ number, numberText, description }) {
    return (
        <div>
            <div className='font-bold text-4xl'>
                <div className='rating'>{number}</div>
                <div>{numberText}</div>
            </div>
            <p className='text-xl mt-5'>{description}</p>
        </div>
    )
}
