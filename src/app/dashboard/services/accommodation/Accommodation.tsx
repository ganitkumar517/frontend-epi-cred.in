'use client'
import React, { useState } from 'react'
import AccommodationForm from './AccommodationForm'

export default function Accommodation() {
    const [step, setStep] = useState(1)
    return (
        <div className='mt-6 pr-36 pb-6'>
            <div>
                <div>
                    <span className='text-4xl font-bold text-[#3A3A3A] mr-8'>Accommodation</span>
                    <span className='text-2xl text-secondary-50'><span className='text-secondary-75'>Step{step} </span> of Step3</span>
                </div>
                <p className="text-secondary-75 mt-4">Fill the academic details to move to third step</p>
            </div>
            <div>
                <AccommodationForm setStepCount={setStep} />
            </div>
        </div>
    )
}
