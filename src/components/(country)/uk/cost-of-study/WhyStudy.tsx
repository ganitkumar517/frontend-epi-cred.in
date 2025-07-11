import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function WhyStudy() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <Description description='Studying in the UK is a big deal because of its top-ranked universities, globally recognized degrees, and multicultural environment. But before packing your bags, it’s important to understand how much it really costs to live and study there. From tuition fees that vary by course and university to daily living expenses like rent, food, travel, and more, managing your finances smartly can make a big difference. Let’s break down the main costs you need to consider, and we will also share tips to help you plan your budget better.' />
            <div className='flex flex-col gap-4 mt-6'>
                <DescriptionToTitle description='Why Study ' title=' in UK?' />
                <Description description='Here are the main reasons that attract more students to the UK:' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"The UK is home to prestigious universities such as Oxford, Cambridge, Imperial College London, and University College London, all of which consistently rank among the world’s best."} />
                    <PointWithCheck description={"The UK is a major English-speaking country, which means you will get to polish your English-speaking skills. Plus, you will get to polish your English-speaking skills."} />
                    <PointWithCheck description={"Most undergraduate degrees take just 3 years and postgraduate courses 1 year. This can help save both time and money."} />
                    <PointWithCheck description={"The UK’s teaching style is practical and encourages independent thinking, helping students build real-world skills."} />
                </div>
            </div>
        </div>
    )
}
