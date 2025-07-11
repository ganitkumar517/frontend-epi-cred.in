import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function PartTime() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Part-Time Jobs and ' title=' Work Opportunities' />
            <Description description='Working part-time is a good way to pay for daily expenses like traveling, eating, and other small expenses. This also gives you valuable work experience outside the classroom, and you also get to learn something new as well.' />
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <p className='md:text-sm text-xs font-bold mb-4'>Types of Part-Time Jobs:</p>
                <div className='flex flex-col gap-4 text-sm md:text-text-xs font-light'>
                    <PointWithCheck description={<div className='font-bold'>Off-Campus Jobs:</div>} />
                    <ol className='list-disc pl-4'>
                        <li>If you’re studying in France, you’re allowed to work part-time, even if you’re an international student. You just need to have a valid student resident permit if you're not from the EU.</li>
                        <li>You can work up to 964 hours in a year, which comes to about 20 hours a week. Algerian students have a slightly different rule: they can work up to 50% of full-time hours.</li>
                        <li>The best part is that these jobs are planned around your class and study schedule, so they won’t affect your academics.</li>
                        <li>There are some limits, though. You can’t work more than 670 hours between September and June and not more than 300 hours between July and August.</li>
                    </ol>
                </div>
                <div className='flex flex-col gap-4 text-sm md:text-text-xs font-light'>
                    <PointWithCheck description={<div className='font-bold'>On-Campus Jobs:</div>} />
                    <ol className='list-disc pl-4'>
                        <li>You can also work at your own university in France. These jobs usually run from September to August for a full academic year, and this includes helping during orientation, assisting tuition, events or supporting disabled students.</li>
                        <li>The best thing is that the plan of these jobs is around your class and study program, so they do not affect your academics.</li>
                        <li>There are some limits though. You can’t work more than 670 hours between September and June, and not more than 300 hours between July and August.</li>
                    </ol>
                </div>
            </div>
        </div>
    )
}
