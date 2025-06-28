import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

export default function NonGovtScholarship() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Private ' description=' Scholarships' />
            <BlueAccordion title={`1. Rotary Peace Fellowships`} description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`Rotary Peace Fellowship is one of the best scholarships for students who want to pursue a master’s degree in peace and development studies. The program is offered typically between 15 to 24 months and also includes 2-3 months of field studies to get hands-on experience. `} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Applicants must have strong English language skills. <br />
                                → Relevant work experience in peace-related fields <br />
                                → Strong academic background <br />
                                → Have at least 3 years of full-time relevant experience in similar skills.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → Tuition fees and other college/ university fees. <br />
                                → Accommodation and round-trip transportation during internship. <br />
                                → Field-study expenses
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                For More information - {" "}
                                <a
                                    href="https://www.rotary.org/en/our-programs/peace-fellowships#:~:text=The%20fellowships%20cover%20tuition%20and%20fees%2C%20room%20and,fellows%20who%20now%20work%20in%20over%20140%20countries."
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Rotary Peace Fellowship
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. Westpac Future Leaders Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`The Westpac Future Leaders Scholarship is highly competitive due to the selection of up to 17 leaders who are awarded every year. It focuses on targeting outstanding individuals with leadership potential.`} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Australian citizen or permanent resident in Asia, or a thriving tech sector. <br />
                                → Applying for a master's or PhD in a priority area
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → Up to AUD 120,000 over a 2–3-year period o cover accommodation and cost of living. <br />
                                → Students get the opportunity to enroll in the leadership development program <br />
                                → Mentorship and networking
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                For More Information - {" "}
                                <a
                                    href="https://scholarships.unimelb.edu.au/awards/westpac-future-leaders-scholarship#:~:text=The%20Future%20Leaders%20Scholarship%20is%20provided%20by%20the,Australia%20in%20Asia%20or%20a%20thriving%20tech%20sector."
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Westpac Future Leaders Scholarship
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
            <BlueAccordion title='3. Macquarie University early acceptance scholarship ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`The scholarship is aimed at Indian students, and this scholarship encourages early acceptance into undergraduate or postgraduate coursework degrees `} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Applicants should either be Indian citizens or from a country within the ASEAN region. <br />
                                → You must not already be receiving any full-tuition scholarship or government sponsorship, unless the university has specifically approved it. <br />
                                → For complete details and eligibility, visit the official university website.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → 25% of the tuition fee covers <br />
                                → Living cost stipend up to AUD 10,000/yearly.
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                For More information - {" "}
                                <a
                                    href="https://www.mq.edu.au/study/admissions-and-entry/scholarships/international/asean-10-000-early-acceptance-scholarship"
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Macquarie Univerisity Early Acceptance Scholarship
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
        </div>
    )
}
