import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import HowToApply from './HowToApply'

export default function UniversitySpecificScholarship() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='University-Specific ' description='Scholarships' />
            <BlueAccordion title={`Goethe University Frankfurt`} description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`Goethe Goes Global Scholarship: Designed for master's students, this scholarship provides a monthly stipend and opportunities for academic development. `} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Applicants must have a good academic background throughout their studies. <br />
                                → Pursuing masters  are eligible for the scholarship.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → €1,000/month <br />
                                → Mentoring and research support
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                Click here for the official website of  {" "}
                                <a
                                    href="https://www.goethe-university-frankfurt.de/en"
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Goethe University Scholarships
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. Kuhne Logistics University (KLU) Merit-Based Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`KLU offers partial to full tuition waivers for bachelor's and master's students based on academic excellence. `} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Minimum 2.0 GPA on a German Scale. <br />
                                → English Language Proficiency (If applicable). <br />
                                → Consistent Good Academic Score.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → 50%–100% tuition fee waivers: depends on the merit score.
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                Click here for the official website, {" "}
                                <a
                                    href="https://www.klu.org/"
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    KLU Scholarships
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
            < BlueAccordion title='3. CBS International Business School Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`CBS provides various scholarships for international students, including merit-based and need-based financial aid. `} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Strong Academic background. <br />
                                → Proof of social engagement (if applicant for service-based award). <br />
                                → Good motivation letter (1-2 pages).
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → Tuition fee reductions <br />
                                → Monthly financial aid based on performance
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                For more information - {" "}
                                <a
                                    href="https://www.cbs.de/en/financing"
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    CBS Scholarships
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
            <HowToApply />
        </div >
    )
}
