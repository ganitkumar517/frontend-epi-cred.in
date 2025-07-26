import React from 'react'
import Description from '../common/Description'
import CTAButton from '../common/CTAButton'


export default function Introduction() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <div className='flex flex-col gap-6'>
                <Description description='If you are an Indian student and have made up your mind to go for your higher studies in the US, well, that is a great choice. In the USA, there are many top-ranked universities in the world, and you are likely to get a high ROI. ' />
                <Description description='Even recent data says that in the last academic year, 30% of the international students in the US were Indians. But going for your higher studies in the US might burn a hole in your pocket because fees in these top institutions and living expenses are very high. ' />
                <Description description='This is why Scholarships for Indian Students in the US can help decrease that burden. My aim in this blog is to make you aware of some of the best scholarships that you can apply to if you are planning to pursue your higher studies in the US. In the end, I will also provide some tips that will help you maximize your chances of getting a scholarship. ' />
            </div>
            <CTAButton description='Unlock Global Education Opportunities' buttonText='Get Expert Scholarship Guidance for Free! ' onClick={() => window.location.href = "#form"} />
        </div>
    )
}
