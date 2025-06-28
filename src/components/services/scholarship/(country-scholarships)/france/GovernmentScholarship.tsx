import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'

export default function GovernmentScholarship() {
  return (
    <div className='flex flex-col gap-6 py-12'>
      <TitleToDescription title='Government ' description='Scholarships' />
      <BlueAccordion title='1. Eiffel Excellence Scholarship Program' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description={`This scholarship is open to students who are applying for master's and Ph.D. programs in specific fields like engineering, economics, and law.`} />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → Monthly allowance (€1,181 for master's, €1,700 for Ph.D.) <br />
              → International travel, <br />
              → Health insurance <br />
              → Cultural activities
            </div>
          </div>
        </div>
      } />
      <PurpleAccordion title='2. Charpak Scholarship Program (This is one of the most prestigious scholarships)' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description={`You are eligible if you are an Indian student applying for undergraduate, master's, or exchange programs in France.`} />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              <strong>Charpak AME</strong><br />
              → Monthly stipend<br />
              → Tuition fee waiver<br />
              → Visa fee waiver<br />
              → Assistance with housing<br />
              <strong>Charpak Exchange</strong><br />
              → Stipend<br />
              → Visa fee waiver<br />
              <strong>Charpak Lab (For research internships)</strong><br />
              → Stipend<br />
              → Travel allowance
            </div>
          </div>
        </div>
      } />
      <BlueAccordion title='3. Raman–Charpak Fellowship ' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description='Indian and French Ph.D. students who are working on short-term research projects.' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → Fellowship of 1500 Euros per month to meet daily expenses <br />
              → Local travel<br />
              → Accommodation charges and Social Security charges<br />
              → Airfare ticket in economy class between India and France (only one ticket)<br />
              → Travel and health insurance coverage wherever required
            </div>
          </div>
        </div>
      } />
    </div>
  )
}
