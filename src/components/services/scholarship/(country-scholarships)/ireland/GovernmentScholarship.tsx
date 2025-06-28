import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'

export default function GovernmentScholarship() {
  return (
    <div className='flex flex-col gap-6 py-12'>
      <TitleToDescription title='Government ' description='Scholarships' />
      <BlueAccordion title='1. Government of Ireland International Education Scholarships ' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description='To be eligible for this scholarship, you must have a domiciliary of origin outside the EU/EEA, Switzerland and the United Kingdom. Also, applicants who are applying for a master’s, PG diploma, or PhD from an eligible institution in Ireland can apply for this scholarship.' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → Stipend of €10,000 for one year of full-time study at NFQ levels 9 or 10  <br />
              → The host universities must grant a complete tuition fee waiver to the scholarship recipients for the duration of their award year
            </div>
          </div>
        </div>
      } />
      <PurpleAccordion title='2. Government of Ireland Postgraduate Scholarship Program' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
            <Description description='This scholarship is open to both EU and non-EU students who are going to pursue research-based master’s or PhD programs in any discipline.' />
          </div>
          <div>
            <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
            <div className='font-light'>
              → A stipend of €22,000 per year <br />
              → A part of the fees, including non-EU fees, up to a maximum of €5,750 per annum <br />
              → Eligible direct research expenses are around €3,250 per annum
            </div>
          </div>
        </div>
      } />
    </div>
  )
}
