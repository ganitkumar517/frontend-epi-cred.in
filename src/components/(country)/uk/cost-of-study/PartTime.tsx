import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function PartTime() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Part-Time Jobs and ' title=' Work Opportunities' />
            <Description description='Working part-time in the UK is a great way to manage your everyday expenses like food, transport, and other personal needs. It also gives you valuable real-world experience and a chance to build new skills outside the classroom.' />
            <Description description={`If you’re an international student on a student visa in the UK, you are allowed to work up to 20 hours per week during term time and full-time during holidays. These 20 hours include all paid or unpaid work, and going beyond this limit can affect your visa status. It's important to check your visa sticker (vignette) or Biometric Residence Permit (BRP) for specific work conditions before starting a job.`} />
            <p className='md:text-sm text-xs font-bold'>Types of Part-Time Jobs</p>
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>On-campus Jobs</p>
                <PointWithCheck description={"Roles include library assistant, research or teaching assistant, administrative staff, or working at campus facilities."} />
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
