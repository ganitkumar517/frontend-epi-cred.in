import React from 'react'
import Description from '../common/Description'
import CTAButton from '../common/CTAButton'


export default function Introduction() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <div className='flex flex-col gap-6'>
                <Description description='Pursuing higher studies in the United Kingdom is a dream for many students. The UK offers a wide range of specialized courses, high-quality education, and a transformative career journey with rich cultural exposure. However, the financial burden is one of the biggest challenges in studying UK for Indian students. To solve this problem, various world-class institutions and organizations are providing scholarships and financial aid to support Indian students in their academic journey. ' />
                <Description description='Here are the top UK scholarships for Indian students that unlock your global opportunities. ' />
            </div>
            <CTAButton description='Unlock Global Education Opportunities' buttonText='Get Expert Scholarship Guidance for Free!' onClick={() => window.location.href = "#form"} />
        </div>
    )
}
