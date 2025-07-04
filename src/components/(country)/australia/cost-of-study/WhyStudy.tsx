import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function WhyStudy() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <Description description='Studying in Australia is an exciting opportunity for international students. The country is rapidly becoming famous among Indian students as well because of its high quality of education and career opportunities that will help them gain global experience. However, for any international who is planning to study in a country like Australia, it is essential to know all the costs related to it. The overall expenses are not just limited to tuition fees. Other costs like living costs, accommodation, health insurance, and visa charges also contribute to the overall cost of studying in Australia. Careful planning and a clear understanding of each cost can help students make wise decisions to handle their finances. So, let’s now understand what costs and how much you, as an Indian student, will have to bear while studying in Australia.' />
            <Description description='But going to study in Canada can cost you an arm and a leg. When you go abroad for your higher studies, there are many expenses that you should consider, like accommodation, transportation, and many more. Moreover, the cost can vary and will depend on the level of program you are going for. Let’s discuss all these aspects. This will give you an idea about how much you are going to spend if you go to study in Canada.' />
            <div className='flex flex-col gap-4 mt-6'>
                <DescriptionToTitle description='Why Study ' title=' in Australia?' />
                <Description description='Let’s first understand why Australia is a good place to pursue higher studies.' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"Australia's research and development (R&D) efforts have resulted in numerous groundbreaking innovations. Among these are the cochlear implant, the cervical cancer vaccine, Wi-Fi, the black box flight recorder, Google Maps, and silicon photovoltaic solar cells, along with many other significant advancements. This is why there is no surprise that almost 90 percent of Australian research is rated at or above world standard."} />
                    <PointWithCheck description={"Australian universities have consistently ranked among the world’s best for quality education, student satisfaction, and global reputation. Prestigious global rankings, including the Times Higher Education World University Rankings, THE Impact Rankings, QS World University Rankings, and the Academic Ranking of World Universities (ARWU), regularly highlight Australia’s academic excellence and research impact."} />
                    <PointWithCheck description={"Employers in top companies look for professionals who are skilled and think out of the box. Australia’s education system will prepare for this as its education system focuses more on real-world learning. You will get to think creatively and work with others on innovative projects while you study."} />
                    <PointWithCheck description={"Australia is a great place to study because it has people from many different cultures. Almost one-third of the people living there were born in other countries, and many speak languages other than English at home. When you study in Australia, you’ll be part of a welcoming international student community. Over 500,000 students from 192 countries choose to study in Australia."} />
                </div>
            </div>
        </div>
    )
}
