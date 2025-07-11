import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function PartTime() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Part-Time Jobs and ' title=' Work Opportunities' />
            <Description description='International students in Ireland with a valid Stamp 2 visa are allowed to work part-time for up to 20 hours per week during the academic term, and up to 40 hours per week during holidays. To be eligible, you must be enrolled in a full-time course that lasts at least one year and leads to a recognized qualification. ' />
            <p className='md:text-sm text-xs font-bold'>Types of Part-Time Jobs</p>
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>On-campus Jobs</p>
                <PointWithCheck description={"Roles include library assistant, research or teaching assistant, administrative staff, or working at campus facilities"} />
                <PointWithCheck description={"The minimum wage for students is typically around €12 per hour, but many roles pay higher depending on the job and your skills"} />
            </div>
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Off-Campus Jobs</p>
                <PointWithCheck description={"Retail associate, Server/bartender"} />
                <PointWithCheck description={"Barista, Tutor"} />
                <PointWithCheck description={"Dog walker, Ridesharing or delivery driver"} />
                <PointWithCheck description={"Freelance digital work (e.g., graphic design, writing, programming)"} />
                <PointWithCheck description={"Earning potential is similar for on-campus and off-campus jobs"} />
            </div>
        </div>
    )
}
