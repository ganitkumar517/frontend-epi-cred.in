import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function PartTime() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Part-Time Jobs and ' title=' Work Opportunities' />
            <Description description='Up to 24 hours a week, during the regular academic semesters, international students in Canada, as of November 8, 2024, are allowed to work off campus without another work permit. During scheduled breaks (e.g., summer or winter breaks), the students can work full-time.' />
            <p className='md:text-sm text-xs font-bold'>Types of Part-Time Jobs</p>
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>On-campus Jobs</p>
                <PointWithCheck description={"Roles include library assistant, research or teaching assistant, administrative staff, or working at campus facilities "} />
                <PointWithCheck description={"No separate work permit is needed for on-campus jobs if you are a full-time DLI student"} />
            </div>
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Off-Campus Jobs</p>
                <PointWithCheck description={"Retail associate, Server/bartender"} />
                <PointWithCheck description={"Barista, Tutor"} />
                <PointWithCheck description={"Dog walker, Ridesharing or delivery driver"} />
                <PointWithCheck description={"Freelance digital work (e.g., graphic design, writing, programming)"} />
                <PointWithCheck description={"Average hourly wages range from CAD 12–25, depending on the job and city"} />
            </div>
        </div>
    )
}
