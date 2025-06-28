import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'

export default function GovernmentScholarship() {
  return (
    <div className='flex flex-col gap-6 py-12'>
      <TitleToDescription title='Government ' description='Scholarships' />
      <BlueAccordion title='1. Banting Postdoctoral Fellowship' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description=' Only those students who have registered for a postgraduate degree in environmental and social science or health studies are eligible for this scholarship.' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → A stipend of CAD 70,000 per year (taxable) for two years. <br />
              → The stipend is intended to cover living expenses, research costs, and other personal needs.
            </div>
          </div>
        </div>
      } />
      <PurpleAccordion title='2. Canadian Commonwealth Scholarship and Fellowship Plan' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description='You should be a citizen of a commonwealth country. Not that you should reside in your home country at the time of application.' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → The scholarship covers all tuition fees at the Canadian host university. <br />
              → Economy class airfare from India to Canada and back. <br />
              → Funds for research-related costs and books. <br />
              → Health insurance for the duration of your stay in Canada. <br />
              → Scholarship is valid up to 2 years for master’s and up to 4 years for doctoral studies.
            </div>
          </div>
        </div>
      } />
      <BlueAccordion title='3. Ontario Trillium Scholarship (OTS)' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description='You must be an international student with a valid permit to study in Canada. The scholarship is only for the students going for PhD' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → CAD 40,000 per year. <br />
              → Full coverage of tuition fees. <br />
              → Partial coverage of travel costs (varies by university).
            </div>
          </div>
        </div>
      } />
      <PurpleAccordion title='4. Vanier Canada Graduate Scholarships (Vanier CGS) ' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description='You need to be an international student pursuing a Ph.D. at a Canadian institution. ' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → CAD 50,000 per year for three years.<br />
              → Access to Canada’s top research facilities and expertise.
            </div>
          </div>
        </div>
      } />
    </div>
  )
}
