import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyUse = () => {

    return (
        <div className='flex flex-col gap-6 '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center  '>
                Why use EpiCred <span className='text-gradient'> Currency Converter?</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>The EpiCred currency converter helps students planning to study abroad in all aspects, so the currency converter majorly focuses on the students who are planning and pursuing the study in abroad so they can easily financially plan it and make their dreams possible. </p>
            <p className='md:text-sm text-xs font-light '>Using this Currency converter, you can easily get to know about the difference between the value of your currency and different currencies. Every single student faces this issue while planning, pursuing, or going abroad for studies. This is the reason EpiCred & its team made this smart solution for the student community. For more tools and loan-related queries, you can easily check out the Website EpiCred. Follow your dreams to study abroad.</p>
        </div>
    )
}

export default WhyUse