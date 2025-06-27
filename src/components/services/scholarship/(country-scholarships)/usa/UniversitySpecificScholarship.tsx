import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import BlueAccordion from '../common/BlueAccordion'
import PurpleAccordion from '../common/PurpleAccordion'
import HowToApply from './HowToApply'

export default function UniversitySpecificScholarship() {
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='University Specific ' description='Scholarships in the US' />
            <Description description='Then many universities also have their specific scholarships available. ' />
            <BlueAccordion title='1. Stanford Reliance Dhirubhai Fellowship' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='An Indian with a bachelor&apos;s degree and should be admitted to Stanford MBA program.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Around 80% of the tuition fees. <br />
                            → Networking opportunities and helps in leadership development programs.
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. Tata Scholarship at Cornell University' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='An Indian who did her/his secondary education in India and now has got admission to Cornell as an undergraduate.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Provides cost of attendance for the duration of your undergraduate studies.
                        </div>
                    </div>
                </div>
            } />
            <BlueAccordion title='3. Yale University Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='Any international student who has financial condition needs ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Need-based coverage and can cover full tuition fees and living expense
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='4. Illinois Wesleyan University International Student Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='Any international student who has had excellent academic performance.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Scholarships range from $16,000 to $30,000 per year. <br />
                            → It is renewable for up to 4 years if the academic performance is good.
                        </div>
                    </div>
                </div>
            } />
            <HowToApply />
        </div>
    )
}
