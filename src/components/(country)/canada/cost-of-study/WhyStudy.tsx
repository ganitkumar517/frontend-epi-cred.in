import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function WhyStudy() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <Description description='Every year many students go to Canada for their studies. Canada has always been one of the top choices for international students because of its great education system and vast growth opportunities after graduation.' />
            <Description description='But going to study in Canada can cost you an arm and a leg. When you go abroad for your higher studies, there are many expenses that you should consider, like accommodation, transportation, and many more. Moreover, the cost can vary and will depend on the level of program you are going for. Let’s discuss all these aspects. This will give you an idea about how much you are going to spend if you go to study in Canada.' />
            <div className='flex flex-col gap-4 mt-6'>
                <DescriptionToTitle description='Why Study ' title=' in Canada?' />
                <Description description='Here are some compelling reasons that attract more students to Canada:' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"Canadian universities are engaged in research at rates that are among the world's highest. Canada's research-intensive environment is above the G7 average for impact across all of the following disciplines: clinical medicine, biology, information and communication technologies, agriculture and more."} />
                    <PointWithCheck description={"Canada is ranked 11th in the global peace index, and this is also a big reason because students want to go to study in a country where they can feel safe and rely on someone in case they need any help."} />
                    <PointWithCheck description={"If we talk about its academic system, some Canadian universities also rank in the list of top universities in the world."} />
                    <PointWithCheck description={"Canada's Post-Graduation Work Permit Program (PGWPP) and clear pathways to Permanent Residency make it an attractive option for long-term settlement. "} />
                </div>
            </div>
        </div>
    )
}
