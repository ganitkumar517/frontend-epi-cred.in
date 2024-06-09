import React from 'react'

export default function Heading({ startText, endText, HighLighterComponent }) {
    return (
        <div className='text-center relative'>
            <span className='font-bold text-4xl'>
                {startText}
                <span className='text-primary-300 ml-2'>{endText}</span>
            </span>
            {HighLighterComponent}
        </div>
    )
}
