import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import BlueAccordion from '../common/BlueAccordion'
import PurpleAccordion from '../common/PurpleAccordion'

export default function NonGovtScholarship() {
    return (
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='Non-Government ' description='Scholarships' />
            <BlueAccordion title='1. Inlaks Shivdasani Foundation Scholarships' description={
                <div className='flex flex-col gap-4'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='To apply for this scholarship, you need to be an Indian citizen who has scored well in a bachelor’s degree and is under the age of 30. Also, he/she should have an offer letter from a recognized institution in New Zealand.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div>
                            → Tuition Fees <br />
                            → Stipend for living expenses <br />
                            → One-way travel allowance
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title={`2. KC Mahindra Scholarships for Postgraduate Studies Abroad (Apply) `} description={
                <div className='flex flex-col gap-4'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description={`If your academic record is good, and you are willing to apply for a master's, you will have a good chance of getting this prestigious scholarship. `} />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div>
                            → Up to INR 10 lakh per student
                        </div>
                    </div>
                </div>
            } />
            <BlueAccordion title='3. Aga Khan Foundation Scholarship' description={
                <div className='flex flex-col gap-4'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='This scholarship is for students from developing countries who have no other means of financing their studies and have applied for postgraduate studies.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div>
                            → Tuition fees and day-to-day living expenses <br />
                            → The funding split is like a 50% grant and the other half would be a loan
                        </div>
                    </div>
                </div>
            } />
        </div>
    )
}
