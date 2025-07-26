import React from 'react'
import Description from '../common/Description'
import CTAButton from '../common/CTAButton'


export default function Introduction() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <div className='flex flex-col gap-6'>
                <Description description='If you dream of studying in Germany, don’t let finances hold you back.   Germany offers a diverse range of scholarships for international students. This page will explore fully funded, partial, and tuition waiver scholarships, so get ready to start your career to pursue a course in Germany.' />
                <Description description={`Let’s discuss the top scholarships available in Germany, along with application tips, eligibility criteria, and everything else you need to know.`} />
            </div>
            <CTAButton description='Unlock Global Education Opportunities' buttonText='Get Expert Scholarship Guidance for Free!' onClick={() => window.location.href = "#form"} />
        </div>
    )
}
