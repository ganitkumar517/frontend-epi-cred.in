import React from 'react'
import Description from '../common/Description'
import CTAButton from '../common/CTAButton'


export default function Introduction() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <div className='flex flex-col gap-6'>
                <Description description='France is an excellent destination for Indian students with top-class universities and affordable tuition fees. France offers a rich cultural experience where students can learn French and explore art, history, and cuisine. Moreover, France has a good industry network and post-study work opportunities. This makes it easy to get international work experience and achieve good career growth.' />
                <Description description='Pursuing studies in a foreign nation such as France can be an exciting affair. However, it is a very costly endeavor. The total expenditure, ranging from the tuition fees to the cost of living, can easily mount. Scholarships can be a great relief in such situations. They help reduce the financial burden and make quality education more accessible.' />
                <Description description='Let’s take a look at some of the top scholarships that can help you study in France without worrying too much about expenses. ' />
            </div>
            <CTAButton description='Unlock Global Education Opportunities' buttonText='Get Expert Scholarship Guidance for Free!' onClick={() => window.location.href = "#form"} />
        </div>
    )
}
