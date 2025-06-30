import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'

export default function GovernmentScholarship() {
  return (
    <div className='flex flex-col gap-6 py-12'>
      <TitleToDescription title='Government ' description='Scholarships' />
      <BlueAccordion title='1. New Zealand Excellence Awards' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description='You must be a citizen of India and not a citizen or permanent resident of New Zealand or Australia. With that, there should be an unconditional offer letter from a recognized university in New Zealand. ' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → Partial tuition fee waiver (up to NZD 20,000)
            </div>
          </div>
        </div>
      } />
      <PurpleAccordion title='2. Commonwealth Scholarships (NZ)' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description={`This is a fully funded scholarship. You can apply for this scholarship if you are going for a master's or PhD. A strong academic record is essential. `} />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → Full tuition <br />
              → Living allowance <br />
              → Travel <br />
              → Health insurance
            </div>
          </div>
        </div>
      } />
      <BlueAccordion title='3. Manaaki New Zealand Scholarships' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description='This scholarship is open to students from developing countries. India is not always included in this list. You will need to check before applying.' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → Full tuition <br />
              → Stipend for living expenses <br />
              → Airfare <br />
              → Insurance
            </div>
          </div>
        </div>
      } />
    </div>
  )
}
