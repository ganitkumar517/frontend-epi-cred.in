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
            <BlueAccordion title='1. Grenoble INP Foundation Scholarship ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description={`This scholarship is for international students with excellent academic records who are applying for engineering programs.`} />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → €5,000 per semester
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. Émile Boutmy Scholarship ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description={`To be eligible for the scholarship, the students must be first-time applicants to Sciences Po, come from a non-European Union country, have families that do not pay taxes in the European Union, and have been accepted to the Undergraduate or Master's program.`} />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Tuition grants that can range from €3,000 to €12,200 per year
                        </div>
                    </div>
                </div>
            } />
            <BlueAccordion title='3. ENS International Selection Scholarships ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='An international student under 26 years old applying for science or humanities programs can apply for this scholarship. ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Monthly stipend of €1,000 for three years <br />
                            → Accommodation
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='4. HEC Paris Scholarships  ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description={`The scholarship is for international students applying for MBA programs at HEC. `} />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → The amount varies as the admission committee takes different aspects into consideration, like your GMAT score, work history, and the results of your two interviews with HEC Paris MBA alumni.
                        </div>
                    </div>
                </div>
            } />

            <HowToApply />
        </div>
    )
}
