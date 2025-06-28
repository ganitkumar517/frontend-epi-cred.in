import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import BlueAccordion from '../common/BlueAccordion'
import PurpleAccordion from '../common/PurpleAccordion'
import HowToApply from './HowToApply'

export default function NonGovtScholarship() {
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Private and NGO-Funded ' description='Scholarships' />
            <BlueAccordion title='1. Inlaks Shivdasani Foundation Scholarship ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='An Indian citizen who has scored well in bachelor’s and is under the age of 30.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Tuition Fees. <br />
                            → Stipend for living expenses.<br />
                            → One way travel allowance (up to USD 100,000).
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. KC Mahindra Scholarships for Post-Graduate Studies Abroad ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='Indian citizens with a first-class degree or equivalent. Admitted to a recognized university abroad for postgraduate studies (Master’s/PhD).' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Up to INR 10 lakhs (maximum). <br />
                            → Interest-free loan scholarship.<br />
                            → Highly competitive (75+ scholars selected annually).
                        </div>
                    </div>
                </div>
            } />
            <BlueAccordion title='3. JN Tata Endowment for Higher Education ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='You should be an Indian citizen under the age of 45 and should have graduate degree with strong academics.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Loan scholarship ranging from INR 1–10 lakhs. <br />
                            → Partial travel grants or gift scholarships for top applicants.
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='4. Narotam Sekhsaria Scholarship' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='An Indian citizen who is under the age of 30. Additionally, you should be admitted to top institutions abroad, including in Canada (masters only).' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Interest-free loan of up to INR 20 lakhs. <br />
                            → Includes part scholarships (based on need and merit). <br />
                            → Repayment starts after a grace period post-graduation.
                        </div>
                    </div>
                </div>
            } />
            <HowToApply />
        </div>
    )
}
