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
      <Description description='The Government scholarships are funded by the German government, vision for international education and research collaboration between the global countries. ' />
      <BlueAccordion title='1. DAAD Scholarship' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Overview:</p>
            <Description description={`German Academic Exchange Service, this scholarship provides financial support to international students pursuing a master’s, PhD, and postdoctoral studies.`} />
          </div>
          <div className='flex flex-col gap-6'>
            <div>
              <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
              <div className='font-light'>
                → Must be a citizen of India or a citizen of a country eligible for DAAD funding. <br />
                → Good Academic Performance. <br />
                → Relevant 2 years of professional experience in a relevant course or degree. <br />
                → Most of the Courses in Germany are taught in the German language, so German language skills at the B2 level skill required in many specific courses.
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>What it offers: </p>
              <div className='font-light'>
                → Monthly stipend- The scholarship provides €992 per month for Master's students and €1,300 for PhD students. <br />
                → Travel Allowance: Scholarship offers travel allowances, which include airfares. <br />
                → Health Insurance: The scholarship also provides health insurance for international students. <br />
                → Language Course Fees: The scholarship also offers a language course or annual study or research allowance.
              </div>
            </div>
            <div>
              <p className="md:text-sm text-xs font-bold">
                Check out the application process from the official website, {" "}
                <a
                  href="https://www.daad.de/en/studying-in-germany/scholarships/daad-scholarships/"
                  className="text-[#4479CE] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  DAAD Scholarships - An Overview - DAAD
                </a>.
              </p>
            </div>
          </div>
        </div>
      } />
      <PurpleAccordion title='2. Erasmus+' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Overview:</p>
            <Description description={`It's funded by the European Union, and the scholarship provides financial aid to students who have enrolled in the joint program between German and other European universities.`} />
          </div>
          <div className='flex flex-col gap-6'>
            <div>
              <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
              <div className='font-light'>
                → Must be enrolled in a participating university <br />
                → Good academic standing
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>What it offers: </p>
              <div className='font-light'>
                → Monthly stipend €1400 per month <br />
                → Travel and visa grants <br />
                → Tuition fee waivers
              </div>
            </div>
            <div>
              <p className="md:text-sm text-xs font-bold">
                Visit the Erasmus+ official website for the application process - {" "}
                <a
                  href="https://erasmus-plus.ec.europa.eu/"
                  className="text-[#4479CE] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Erasmus+
                </a>.
              </p>
            </div>
          </div>
        </div>
      } />
      <BlueAccordion title='3. Deutschland stipendium' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Overview:</p>
            <Description description={`This scholarship is awarded by the government based on the merit of students. The scholarship provides students with financial support of €300 per month.`} />
          </div>
          <div className='flex flex-col gap-6'>
            <div>
              <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
              <div className='font-light'>
                → Enrolled or accepted in a public or state-recognized German university <br />
                → Demonstrated academic excellence and social commitment
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>What it offers: </p>
              <div className='font-light'>
                → €300/month (split between private sponsors and the government)
              </div>
            </div>
            <div>
              <p className="md:text-sm text-xs font-bold">
                For more information, visit Official website link - {" "}
                <a
                  href="https://www.deutschlandstipendium.de/deutschlandstipendium/de/services/english/english_node.html"
                  className="text-[#4479CE] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Click Here.
                </a>.
              </p>
            </div>
          </div>
        </div>
      } />
    </div>
  )
}
