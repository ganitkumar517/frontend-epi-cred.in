import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'

export default function GovernmentScholarship() {
  return (
    <div className='flex flex-col gap-6 py-12'>
      <TitleToDescription title='Government ' description='Scholarships' />
      <Description description='Government scholarships can give you enormous monetary benefits. These scholarships are basically given to promote cross-cultural learning. These are some popular options:' />
      <BlueAccordion title='1. Fulbright-Nehru Master’s Fellowships' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description='Those individuals who possess at least three years of work experience with a US equivalent bachelor’s degree. Marks should not be less than 55% in graduation. If the applicant has had leadership experience, that would provide an extra edge.' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → J-1 visa support <br />
              → Round-trip airfare <br />
              → Funding for tuition and related academic fees <br />
              → Living stipend, and accident and sickness coverage'
            </div>
          </div>
        </div>
      } />
      <PurpleAccordion title='2. Inlaks Shivdasani Foundation Scholarships ' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description='An Indian citizen who has scored well in bachelor’s and is under the age of 30. Also, he/she should have an offer letter from the US institution. ' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → Tuition Fees <br />
              → Stipend for living expenses  <br />
              → One way travel allowance
            </div>
          </div>
        </div>
      } />
      <BlueAccordion title='3. Hubert H. Humphrey Fellowship Program' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description=' Need to an Indian citizen with at least 5 years of work experience (full-time). Leadership qualities demonstrated and any work towards community service would increase the chances.' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → Pre- academic English language training (in case required) <br />
              → Accident and sickness coverage <br />
              → Monthly stipend and one time setting in allowance as well
            </div>
          </div>
        </div>
      } />
    </div>
  )
}
