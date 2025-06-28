import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

export default function GovernmentScholarship() {

  return (
    <div className='flex flex-col gap-6 py-12'>
      <TitleToDescription title='Government ' description='Scholarships' />
      <BlueAccordion title='1. Australia Awards Scholarships (AAS)' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Overview:</p>
            <Description description={`The Australian Government funds the AAS scholarship. The scholarship offered financial aid to students in their tuition fees and other allowances. The scholarship aims to contribute to the development needs of Australia’s partner countries. `} />
          </div>
          <div className='flex flex-col gap-6'>
            <div>
              <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
              <div className='font-light'>
                → Must be from an eligible country (India included) <br />
                → Strong academic and leadership background <br />
                → Commitment to return and contribute to the home country after graduation
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>What it offers: </p>
              <div className='font-light'>
                → Full tuition fees for the course. <br />
                → Return airfare offers payment of a single return, economy class, and vice versa. <br />
                → Accommodation allowance includes accommodation expenses, textbooks, study material, etc. <br />
                → Living expenses include Overseas Student Health Cover (OSHC)/ health insurance and other supplementary academic support.
              </div>
            </div>
            <div>
              <p className="md:text-sm text-xs font-bold">
                For more information - {" "}
                <a
                  href="https://www.dfat.gov.au/people-to-people/australia-awards/australia-awards-scholarships"
                  className="text-[#4479CE] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  AAS Scholarship
                </a>.
              </p>
            </div>
          </div>
        </div>
      } />
      <PurpleAccordion title='2. Destination Australia Scholarships' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Overview:</p>
            <Description description={`This scholarship program aims to attract and support international students to study in regional Australia. The scholarship was announced in the Australian budget 2024-25. The scholarship provides scholarships to students to enroll in up to 4-year programs.`} />
          </div>
          <div className='flex flex-col gap-6'>
            <div>
              <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
              <div className='font-light'>
                → Minimum 75% in the previous level of education course. <br />
                → Students enroll in a full-time degree at a university or college. <br />
                → Other eligibility criteria can be out on the official website.
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>What it offers: </p>
              <div className='font-light'>
                → Up to AUD 15,000 per year <br />
                → Applicable for Certificate IV to Doctorate level courses
              </div>
            </div>
            <div>
              <p className="md:text-sm text-xs font-bold">
                For more information, Here is the official website - {" "}
                <a
                  href="https://www.education.gov.au/international-education"
                  className="text-[#4479CE] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Destination Australia Scholarship.
                </a>.
              </p>
            </div>
          </div>
        </div>
      } />
      <BlueAccordion title='3. Research Training Program (RTP) Scholarships' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Overview:</p>
            <Description description={`The RTP scholarship financially helps students through the Australian Government. The scholarships support both domestic and international students undertaking research doctorates and research master's degrees.`} />
          </div>
          <div className='flex flex-col gap-6'>
            <div>
              <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
              <div className='font-light'>
                → Enrollment in a higher degree by research at an Australian university.
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>What it offers: </p>
              <div className='font-light'>
                → Stipend of AUD 33,500 to 45,000 per annum in 2025 rate. <br />
                → Tuition fee supported for a minimum of 3 years and up to a maximum of 4 years. <br />
                → Relocation allowance includes accommodation and cost of living. <br />
                → Overseas Student Health Cover (OSHC)
              </div>
            </div>
            <div>
              <p className="md:text-sm text-xs font-bold">
                For more Information - {" "}
                <a
                  href="https://www.education.gov.au/research-block-grants/research-training-program"
                  className="text-[#4479CE] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Research Training Program Scholarship.
                </a>.
              </p>
            </div>
          </div>
        </div>
      } />
    </div>
  )
}
