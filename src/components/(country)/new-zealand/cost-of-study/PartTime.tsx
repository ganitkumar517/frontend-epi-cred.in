import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function PartTime() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Part-Time Jobs and ' title=' Work Opportunities in New Zealand' />
            <Description description='Working part-time in New Zealand can be a good idea to meet your daily expenses like food, travel, and other small expenses. These part-time opportunities will also give you more exposure. In short, you will not only earn some money but gain good experience as well.' />
            <Description description={`You will be allowed to work part-time when you are studying, and you will be given only 20 hours per week. During scheduled breaks in study and during Christmas time, you can work full-time, 40 hours a week. Until you are not a trainee or just starting out, international students with student visas will be paid at least the minimum wage for each hour of work. New Zealand's minimum wage, before taxes, is NZD $23.15, as of April 1, 2024.`} />
            <Description description='If you are participating in an English for Academic Purposes program, a one-trimester student exchange, or a study abroad program, you will not be permitted to work in New Zealand.' />
            <p className='md:text-sm text-xs font-bold'>Types of Part-Time Jobs</p>
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>On-campus Jobs</p>
                <PointWithCheck description={"Roles include library assistant, research or teaching assistant, administrative staff, or working at campus facilities"} />
            </div>
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Off-Campus Jobs</p>
                <PointWithCheck description={"Retail associate, Server/bartender"} />
                <PointWithCheck description={"Barista, Tutor"} />
                <PointWithCheck description={"Dog walker, Ridesharing or delivery driver"} />
                <PointWithCheck description={"Freelance digital work (e.g., graphic design, writing, programming)"} />
            </div>
        </div>
    )
}
