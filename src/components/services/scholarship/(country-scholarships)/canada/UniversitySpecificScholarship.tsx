import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import BlueAccordion from '../common/BlueAccordion'
import PurpleAccordion from '../common/PurpleAccordion'

export default function UniversitySpecificScholarship() {
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='University Specific ' description='Scholarships' />
            <Description description='University specific scholarships can only be applied to that particular university' />
            <BlueAccordion title='1. University of Toronto – Lester B. Pearson International Scholarship ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='This scholarship is for international students who are applying for an undergraduate program. ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Full tuition.<br />
                            → Books.<br />
                            → Incidental fees.<br />
                            → Full residence support for 4 years.
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. McGill University – Entrance Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='For international students who are applying for masters. ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → One-time awards: CAD 3,000. <br />
                            → Renewable scholarships: CAD 3,000–12,000 per year for up to 4 years.
                        </div>
                    </div>
                </div>
            } />
            <BlueAccordion title='3. York University – Global Leader of Tomorrow Scholarships ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='You need to be an international student and should have at least 80% academic average. Leadership experiences will make your case stronger. ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → CAD 20,000/year for 4 years (up to CAD 80,000 total).
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='4. Carleton University – Prestige Scholarships ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='Only international undergraduate student with at least 90% academic average. ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Chancellor’s Scholarship: CAD 30,000 (CAD 7,500/year) <br />
                            → Richard Lewar Entrance Scholarship: CAD 20,000
                        </div>
                    </div>
                </div>
            } />

        </div>
    )
}
