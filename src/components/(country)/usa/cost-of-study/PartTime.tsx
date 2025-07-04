import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function PartTime() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Part-Time Jobs and ' title=' Work Opportunities' />
            <Description description={`The Grants and Assistance ship offers are mostly in the master's and doctoral programs in the United States, which provide students with valuable opportunities. Students in the majority of PhD programs are given assistantships, which assist with tuition and give them a monthly stipend for living expenses.`} />
            <Description description={`The US university offers diverse opportunities and growth, so all the costs are worth it at the same time. The cost of studying in the USA can depend on institutions, lifestyle, and financial assistance. The US cost of study is exorbitant, and no one can afford it. If you are struggling with education loans and scholarship guidance, you must check out the EpiCred website, which solves thousands of students' problems related to studying abroad. Fly high while chasing your dream of studying in the USA. `} />
        </div>
    )
}
