import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function WhyStudy() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <Description description='France is increasingly becoming a top destination for higher education due to its globally ranked universities and affordable education system. The country is gradually becoming popular among Indian students as well. According to a recent joint statement by India and France, the number of Indian students in France is expected to cross 10,000 by the end of this year.' />
            <Description description='However, before you decide to study in France for your higher studies, it becomes necessary to know about all the expenses you have to bear. Studying abroad is not just about paying your fees. There are many other costs that you should think about, such as housing, travel expenses, visa fees and other diverse costs. Let’s understand these costs in detail.' />
            <div className='flex flex-col gap-4 mt-6'>
                <DescriptionToTitle description='Why Study ' title=' in France?' />
                <Description description={`First of all, let's understand why France can be a good option for studies abroad.`} />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"France is famous for its prestige in higher education and research. This is the major reason that French universities have been highly ranked in various prestigious international rankings such as QS, Financial Times rankings and Times Higher Education."} />
                    <PointWithCheck description={"France is also a much more affordable option as the tuition fees here are lower than in some of the Western countries like the US and the UK. You can find many public universities as well where you will have to pay minimal fees."} />
                    <PointWithCheck description={"One more thing worth mentioning is that the country has a great vibe with multiculturism. When you study here, you will meet people of different nationalities, which will give you global exposure."} />
                    <PointWithCheck description={"If you want to work after your studies, France is a great choice. Big companies like L’Oréal, Airbus, and LVMH are based there. The best part is that you can stay for up to 2 years after your course to find a job and get work experience. This makes it easier to start your career and grow professionally in an international environment."} />
                </div>
            </div>
        </div>
    )
}
