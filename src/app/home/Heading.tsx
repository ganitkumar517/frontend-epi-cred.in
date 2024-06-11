import React from 'react'

export default function Heading({ startText, endText, HighLighterComponent }) {
    return (
        <div className='text-center'>
            <span className='font-bold text-4xl relative'>
                {startText}
                <span className='text-primary-300 ml-2'>{endText}</span>
                {HighLighterComponent}
            </span>
        </div>
    )
}
