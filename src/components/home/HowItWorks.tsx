import React from 'react'
import ScrollSlider from './scroll-slider/ScrollSlider'
import Heading from './Heading'

export default function HowItWorks() {
    return (
        <div className='mt-14'>
            <Heading
                    startText={"How it"}
                    endText={"Works?"}
                  />
                  <div className='md:px-12 px-4'>

                      <ScrollSlider />
                  </div>
        </div>
    )
}
