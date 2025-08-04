import React from 'react'
import Description from '../common/Description'
import CTAButton from '../common/CTAButton'


export default function Introduction() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <div className='flex flex-col gap-6'>
                <Description description='Dreaming of studying in Australia? Start your journey with a top scholarship.' />
                <Description description={`Studying in Australia can be affordable with the right scholarships. With the right scholarship, you can chase your dreams with little to no financial stress. Let’s make it happen! In this article, we’ll break down the top scholarships available in 2025, including government, private, and university-funded ones. Whether you're aiming for a full ride or partial tuition help, this guide is for you. `} />
            </div>
            <CTAButton description='Unlock Global Education Opportunities' buttonText='Get Expert Scholarship Guidance for Free!' onClick={() => window.location.href = "#form"} />
        </div>
    )
}
