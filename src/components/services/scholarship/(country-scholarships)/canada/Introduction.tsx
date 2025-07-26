import React from 'react'
import Description from '../common/Description'
import CTAButton from '../common/CTAButton'


export default function Introduction() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <div className='flex flex-col gap-6'>
                <Description description='Many Indian students desire to study in Canada because here, you will find some of the best universities in the world and great job prospects. That is why the majority of Indian students go to Canada every year. But the one big challenge is that studying abroad is costly. The expenses can be quite high. With that, the good thing is that there are plenty of scholarships available that will definitely give you relief.' />
                <Description description='Let’s discuss the top scholarships available for Indian students in Canada, along with application tips, eligibility criteria, and everything else you need to know.' />
            </div>
            <CTAButton description='Unlock Global Education Opportunities' buttonText='Get Expert Scholarship Guidance for Free!' onClick={() => window.location.href = "#form"} />
        </div>
    )
}
