import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function WhyStudy() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <Description description='If you study in Germany, it is worth mentioning that overall expenses can be lower than in nations like the US, UK, or Canada. Nonetheless, it is still an investment, especially for foreign students from India. This is why it is important to understand all the expenses involved in this, from tuition fees to living costs, before applying. Here, we will break down the cost of studying in Germany for Indian students so you can plan your budget better and avoid surprises later.' />
            <div className='flex flex-col gap-4 mt-6'>
                <DescriptionToTitle description='Why Study in ' title=' Germany?' />
                <Description description={`Why is Germany considered a good destination for higher studies? Let’s understand quickly.`} />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"One of the biggest reasons for studying in Germany is that most public universities do not ask for any tuition fees, even for international students. It makes Germany much cheaper than countries such as the United States, Britain, or Australia, where tuition alone can be very expensive. You mainly pay a small semester fee, which often involves public transport and student services."} />
                    <PointWithCheck description={"German universities are known for their strong academic standards and focus on research. Whether you are studying engineering, science, business, or humanities, you will get access to well-structured programs, experienced professors and modern features. Many universities also have strong relations with industry, which helps students achieve real-world experience."} />
                    <PointWithCheck description={"A degree from a German university is respected. This gives you an edge when applying for jobs or further studies, whether in Germany, back in India, or in other countries. Many programs also follow international standards, and a good number are taught in English, which helps non-German speakers."} />
                    <PointWithCheck description={"One of the strongest job markets in Europe is in Germany, especially in areas such as engineering, IT, data science, and management. Many German companies actively hire international graduates. It is a clear way from student visas to work visas and even permanent residence. If you secure the job after graduation, you can apply for a blue card, which can lead to permanent residence in a few years."} />
                </div>
            </div>
        </div>
    )
}
