import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

export default function GovernmentScholarship() {
  const tableData = [
    {
      degree: 'Bachelor’s ',
      scholarship: 'Not Available',
    },
    {
      degree: 'Master’s',
      scholarship: 'Available ',
    },
    {
      degree: 'PhD (Doctoral) ',
      scholarship: 'Not Available',
    },
  ];
  const tableData3 = [
    {
      degree: 'Bachelor’s ',
      scholarship: 'Not Available',
    },
    {
      degree: 'Master’s',
      scholarship: 'Available ',
    },
    {
      degree: 'PhD (Doctoral) ',
      scholarship: 'Not Available',
    },
  ];
  const tableData2 = [
    {
      type: `Commonwealth Master's Scholarships`,
      student: 'Students from eligible countries ',
      level: 'Master’s'
    },
    {
      type: 'Commonwealth PhD Scholarships ',
      student: 'Research-focused students ',
      level: 'Doctoral'
    },
    {
      type: 'Shared Scholarships (UK Universities)',
      student: `For specific master's programs`,
      level: 'Master’s '
    },
    {
      type: 'Split-site PhD Scholarships',
      student: 'For joint supervision of PhDs',
      level: 'Doctoral'
    },
    {
      type: 'Distance Learning Scholarships ',
      student: 'Online programs ',
      level: 'Master’s '
    },
    {
      type: 'Medical Fellowships ',
      student: 'For mid-career professionals',
      level: 'Postgraduate '
    },
  ];
  return (
    <div className='flex flex-col gap-6 py-12'>
      <TitleToDescription title='Government ' description='Scholarships' />
      <BlueAccordion title='1. Chevening Scholarships' description={
        <div className='flex flex-col gap-6'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Overview:</p>
            <Description description={`This scholarship is open to students who are applying for master's and Ph.D. programs in specific fields like engineering, economics, and law.`} />
          </div>
          <div className='flex flex-col gap-6'>
            <div>
              <p className='md:text-sm text-xs font-bold'>What it offers:</p>
              <div className='font-light'>
                The Chevening UK scholarships for Indian students offer various fees and allowances. Here is the list: <br />
                → University tuition fees and monthly stipend <br />
                → Travel allowance from India to the UK & the UK to India <br />
                → Cost of one visa application <br />
                → Travel grants and aid for Chevening events/ occasions in the UK
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>Eligibility: </p>
              <div className='font-light'>
                → Indian citizenship or holding citizenship of a Chevening-eligible territory or country. <br />
                → Undergraduate degree. <br />
                → Proof of English proficiency tests like IELTS, TOEFL, or equivalent. <br />
                → Minimum of two years' work experience which required specifically requiring 2800 hours of working experience either full-time or part-time.
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>Course Requirement:</p>
              <div className='font-light'>
                Students must be enrolled in a full-time course, which generally starts in September/October. The UK scholarships for Indian students offer a master's program, not a research-funded MRes program. Other than this course it can't be part-time or long-term.
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>Application Period:</p>
              <div className='font-light'>
                The application process starts from August and closes in November annually.
              </div>
            </div>
            <div>
              <TableContainer className='!rounded-none' component={Paper}>
                <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table" className='!font-sarabun'>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#640075' }}>
                      {['Degree', 'Scholarship Availability'].map(
                        (header, index) => (
                          <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>
                            {header}
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableData.map((row, index) => (
                      <TableRow
                        key={index}
                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                      >
                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.degree}</TableCell>
                        <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.scholarship}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
          </div>
        </div>
      } />
      <PurpleAccordion title='2. Commonwealth Scholarships' description={
        <div className='flex flex-col gap-4'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Overview:</p>
            <Description description={`Commonwealth UK Scholarships for Indian students are aimed at students from low and middle-income Commonwealth countries, including India, to make an impact global level. Be more sensitive and specific. Consider: “…to students from economically disadvantaged backgrounds and those with disabilities.`} />
          </div>
          <div className='flex flex-col gap-6'>
            <div>
              <p className='md:text-sm text-xs font-bold'>What it offers:</p>
              <div className='font-light'>
                The Commonwealth UK scholarships for Indian students offer various fees and allowances. Here is the list: <br />
                → Tuition fees  <br />
                → Travel allowance to and from the UK.  <br />
                → Living allowances in the UK  <br />
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>Eligibility: </p>
              <div className='font-light'>
                → Indian citizenship or holding citizenship of a Commonwealth country. <br />
                → Meet English language proficiency requirements (e.g., IELTS, TOEFL, or equivalent).  <br />
                → Undergraduate degree with at least 60% marks. <br />
                → An income certificate or other equivalent certification.
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>Application Period:</p>
              <div className='font-light'>
                The application form start may vary depending upon the course but generally starts in September and ends in December. The distance learning course application form may vary from the regular course application form.
              </div>
            </div>
            <div>
              <TableContainer className='!rounded-none' component={Paper}>
                <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table" className='!font-sarabun'>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#640075' }}>
                      {['Type of Scholarship ', 'Target Students', 'Level of Study'].map(
                        (header, index) => (
                          <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>
                            {header}
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableData2.map((row, index) => (
                      <TableRow
                        key={index}
                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                      >
                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.type}</TableCell>
                        <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.student}</TableCell>
                        <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.level}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
          </div>
        </div>
      } />
      <BlueAccordion title='3. GREAT Scholarships India' description={
        <div className='flex flex-col gap-4'>
          <div>
            <p className='md:text-sm text-xs font-bold'>Overview:</p>
            <Description description={`Great Scholarship offers collaboration between the UK government and UK higher education institutions to offer scholarships to Indian students for a variety of one-year postgraduate courses.`} />
          </div>
          <div className='flex flex-col gap-6'>
            <div>
              <p className='md:text-sm text-xs font-bold'>What it offers:</p>
              <div className='font-light'>
                → Scholarship provides £10,000 towards tuition fees for a 1-year master's program. <br />
                → Universities partnership - the University of Edinburgh, the University of Manchester, the University of Bath, and more.
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>Eligibility: </p>
              <div className='font-light'>
                → Indian citizenship. <br />
                → Must hold an Undergraduate degree.<br />
                → Meet English language proficiency tests like IELTS, TOEFL, or equivalent.
              </div>
            </div>
            <div>
              <p className='md:text-sm text-xs font-bold'>Application Period:</p>
              <div className='font-light'>
                Application forms are generally available from April to July; it may vary from college to college.
              </div>
            </div>
            <div>
              <TableContainer className='!rounded-none' component={Paper}>
                <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table" className='!font-sarabun'>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#640075' }}>
                      {['Degree', 'Scholarship Availability'].map(
                        (header, index) => (
                          <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>
                            {header}
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableData3.map((row, index) => (
                      <TableRow
                        key={index}
                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                      >
                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.degree}</TableCell>
                        <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.scholarship}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
          </div>
        </div>
      } />
    </div>
  )
}
