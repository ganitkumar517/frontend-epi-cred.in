import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import BlueAccordion from '../common/BlueAccordion'
import PurpleAccordion from '../common/PurpleAccordion'
import HowToApply from './HowToApply'

export default function UniversitySpecificScholarship() {
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='University Specific ' description='Scholarships' />
            <BlueAccordion title='1. University of Auckland International Student Excellence Scholarship' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description={`An international student who is applying for an undergraduate, PGDip, or master's programme is eligible for this scholarship.`} />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Up to NZD 10,000 toward tuition fees
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. University of Otago International Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='This scholarship is for high-achieving students who are going for a master’s or PhD ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → NZD 15,000–27,000 annually, plus tuition (varies)
                        </div>
                    </div>
                </div>
            } />
            <BlueAccordion title='3. Victoria University of Wellington Tongarewa Scholarship' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='This scholarship is for new international students who are applying for a UG or PG program. ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → NZD 5,000 to NZD 10,000
                        </div>
                    </div>
                </div>
            } />

            <HowToApply />
        </div>
    )
}
