import React from 'react'
import Description from '../common/Description'
import CTAButton from '../common/CTAButton'


export default function Introduction() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <div className='flex flex-col gap-6'>
                <Description description='New Zealand is becoming an increasingly popular destination for Indian students due to its globally recognized education system, safe and inclusive environment, and strong post-study work opportunities. If you compare it with countries like the US and the UK, New Zealand offers more affordable tuition and living costs. The country is also known for its high quality of life and is consistently ranked among the safest in the world.' />
                <Description description='If you are looking for top scholarships that will help you decrease your financial burden, you are in the right place. Scholarships are very helpful as they offer you various benefits, not only monetary, but you also get access to a wide network of like-minded people. This eventually helps in the long-term career. Let us go through all the popular scholarships available to study in New Zealand.' />
            </div>
            <CTAButton description='Unlock Global Education Opportunities' buttonText='Get Expert Scholarship Guidance for Free!' onClick={() => window.location.href = "#form"} />
        </div>
    )
}
