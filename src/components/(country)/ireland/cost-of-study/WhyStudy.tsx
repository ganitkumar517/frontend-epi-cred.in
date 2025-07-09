import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function WhyStudy() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <Description description='If you are thinking of studying in Ireland, you must know how much it will cost you to study there. Now, Ireland, without any doubt, is a top choice among many international students, including Indian students. However, studying in a country like Ireland could be quite expensive. If we compare the expenses with other countries like the US or the UK, Ireland is less expensive. Still, if you do not make a good financial strategy, it can become financially burdensome. Here, we are going to walk through how much you may have to bear while studying in Ireland.' />
            <div className='flex flex-col gap-4 mt-6'>
                <DescriptionToTitle description='Why Study ' title=' in Ireland?' />
                <Description description='To begin with, let’s quickly understand why you should study in Ireland.' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"Ireland has some of the best universities in the world. Many of these universities are ranked in the top 3%. The Irish education system focuses on research and development that will give you more practical exposure."} />
                    <PointWithCheck description={"Another appealing thing is that you can seek permanent residency after just two years if you begin working there after your degree ends and your role is listed on the Irish government's Critical Skills Occupations List."} />
                    <PointWithCheck description={"Ireland is home to prestigious universities like Trinity College Dublin and University College Dublin, which are known globally for academic excellence and research. The education system emphasizes critical thinking, innovation, and practical learning."} />
                    <PointWithCheck description={"Ireland is one of the safest places to be. The people are friendly and helpful, making it a great spot for international students to live and study without any worries."} />
                </div>
            </div>
        </div>
    )
}
