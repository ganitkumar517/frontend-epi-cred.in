import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import BlueAccordion from '../common/BlueAccordion'
import PurpleAccordion from '../common/PurpleAccordion'

export default function UniversitySpecificScholarship() {
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='University Specific ' description='Scholarships' />
            <BlueAccordion title='1. Global Excellence Scholarships (UCD)' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='You are eligible if you are a non-EU student with outstanding academic records. ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Partial or full tuition fee waivers (50% or 100%)
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. Global Excellence Undergraduate & Postgraduate Scholarships (TCD)' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='Applicants who have received a conditional or unconditional offer for an undergraduate programme.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → 1-year scholarships valued between €3000 to €5000 each
                        </div>
                    </div>
                </div>
            } />
            <BlueAccordion title='3. International Student Scholarships (University of Galway)' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='A non-EU student with high academic achievements.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → This is a merit-based scholarship and covers partial tuition fees
                        </div>
                    </div>
                </div>
            } />
        </div>
    )
}
