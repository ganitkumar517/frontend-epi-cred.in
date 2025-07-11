import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function WhyStudy() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <Description description={`The cost of studying in the USA is a big financial burden for many students. The major reason is the high cost of tuition fees of the universities in the USA, and the second is the cost of living and accommodation. The US is the world's most popular destination for international students, which is the reason for the high cost of studying.`} />
            <Description description='According to HSBC’s 2018 report, the USA is the priority of parents and students when considering international education. If you are thinking of pursuing any degree in the US, here are some tips and guidance for you to make you financially aware and guided.' />
            <div className='flex flex-col gap-4 mt-6'>
                <DescriptionToTitle description='Why Study ' title=' in USA?' />
                <Description description='Here are the 5 main reason students study in USA:' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"The USA is the hub of top ranked universities like Harvard, MIT, and Stanford."} />
                    <PointWithCheck description={"The USA degree is highly respected worldwide and students get global exposure after completing the course."} />
                    <PointWithCheck description={"Diverse range of programs and real world-based quality education."} />
                    <PointWithCheck description={"The U.S. is known for its advanced research and innovation in science and technology, giving international students the opportunity to work on cutting-edge projects and collaborate with leading experts in their fields."} />
                    <PointWithCheck description={"Safe and welcoming environment for Indian students to studying in USA."} />
                </div>
            </div>
        </div>
    )
}
