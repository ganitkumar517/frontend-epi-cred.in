import React from 'react'
import Description from '../common/Description'
import CTAButton from '../common/CTAButton'


export default function Introduction() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <div className='flex flex-col gap-6'>
                <div className='md:text-sm text-xs font-light'>
                    Ireland, without any doubt, is an excellent destination for an international student who wants to study abroad. You will find some of the oldest and prestigious universities here: <br />
                    → Trinity College Dublin ranked <br />
                    → University College Dublin ranked<br />
                    → University College Cork
                </div>
                <Description description='These universities have renowned faculties, and even the research faculties are very advanced. You will get all the resources you need to learn and grow. All these things will help you get high-paying, in-demand jobs, and if you have entrepreneurial aspirations, you are going to learn all about how you can scale a business.' />
                <Description description='Studying in Ireland is relatively cheaper than studying in the US, UK, or Canada. However, paying the fees and managing other expenses is still a big challenge. Most students take out education loans for this purpose. Apart from this, scholarships are really good options that will help you reduce this burden. Let us discuss what scholarships are available for Indian students to study in Ireland.' />
            </div>
            <CTAButton description='Unlock Global Education Opportunities' buttonText='Get Expert Scholarship Guidance for Free!' onClick={() => window.location.href = "#form"} />
        </div>
    )
}
