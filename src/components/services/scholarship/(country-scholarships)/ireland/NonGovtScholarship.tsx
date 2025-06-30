import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import BlueAccordion from '../common/BlueAccordion'
import PurpleAccordion from '../common/PurpleAccordion'

export default function NonGovtScholarship() {
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Non-Government ' description='Scholarships' />
            <BlueAccordion title='1. Inlaks Shivdasani Foundation Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='An Indian citizen who has scored well in a bachelor’s and is under the age of 30. Also, he/she should have an offer letter from an Irish institution.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Tuition Fees <br />
                            → Stipend for living expenses <br />
                            → One-way travel allowance
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title={`2. Fulbright-Nehru Master's Fellowships`} description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description={`An Indian citizen with at least three years of professional work experience, a bachelor's degree, and demonstrated leadership qualities.`} />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Full tuition <br />
                            → Living Stipend <br />
                            → Airfare <br />
                            → Health Insurance for one to two years of study
                        </div>
                    </div>
                </div>
            } />
        </div>
    )
}
