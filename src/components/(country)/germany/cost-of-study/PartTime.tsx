import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function PartTime() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Part-Time Jobs and ' title=' Work Opportunities' />
            <Description description='Working part-time is a good way to pay for daily expenses like traveling, eating, and other small expenses. This also gives you some sort of off-campus exposure, and you also get to learn something new as well.' />
            <Description description={`If you are an international student from outside the European Union or EEA in Germany, you are allowed to work for 140 all day or 280 half a day each year. A full day means working for more than 4 hours, while half a day means working for 4 hours. During your semester breaks, you can work full-time without limits. If you want to work more than these hours during the semester, you’ll need special permission from the local Foreigners' Office.`} />
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <p className='md:text-sm text-xs font-bold mb-4'>Types of Part-Time Jobs:</p>
                <div className='flex flex-col gap-4 text-sm md:text-text-xs font-light'>
                    <PointWithCheck description={<div><span className='font-bold'>On-Campus Jobs:</span> Roles include library assistant, research or teaching assistant, administrative staff, or working at campus facilities</div>} />

                </div>
                <div className='flex flex-col gap-4 text-sm md:text-text-xs font-light'>
                    <PointWithCheck description={<div className='font-bold'>Off-Campus Jobs:</div>} />
                    <ol className='list-disc pl-4'>
                        <li>Retail associate, Server/bartender</li>
                        <li>Barista, Tutor</li>
                        <li>Dog walker, Ridesharing or delivery driver</li>
                        <li>Freelance digital work (e.g., graphic design, writing, programming)</li>
                    </ol>
                </div>
            </div>
        </div>
    )
}
