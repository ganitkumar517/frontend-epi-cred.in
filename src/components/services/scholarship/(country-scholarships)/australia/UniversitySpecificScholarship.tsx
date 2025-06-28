import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import HowToApply from './HowToApply'

export default function UniversitySpecificScholarship() {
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
            scholarship: 'Available',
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
            degree: 'Bachelor’s ',
            scholarship: 'Not Available',
        },
        {
            degree: 'Master’s',
            scholarship: 'Available ',
        },
        {
            degree: 'PhD (Doctoral) ',
            scholarship: 'Available ',
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='University-Specific ' description='Scholarships' />
            <BlueAccordion title={`1. University of Melbourne – Graduate Research Scholarships `} description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`The Graduate research scholarship offers students a 100% fully funded scholarship of up to AUD135000. The scholarship is for master's and PhD students who demonstrate academic excellence.`} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Good marks in a previous academic degree or course. <br />
                                → Students must have potential in their field of study.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → Fully funded tuition fees and 100% fee remission. <br />
                                → Living allowance or cost of living of up to AUD 135,000. <br />
                                → Relocation grant of AUD 2000 for students moving from territories other than Victoria or AUD 3000 for students moving from outside Australia. <br />
                                → Overseas student health cover
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                For more Information - {" "}
                                <a
                                    href="https://www.mq.edu.au/study/admissions-and-entry/scholarships/international/asean-10-000-early-acceptance-scholarship"
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Melbourne Graduate Research Scholarship
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. University of Sydney International Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`The scholarship provides financial aid to undergraduate, postgraduate, or postgraduate research. It supports high-achieving international students.`} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Students should have a good command of the English language <br />
                                → Applicants must be citizens of India or any other eligible country. <br />
                                → Have not previously been considered for the scholarship up to 3 times within 5 years. Check out the other eligibility criteria for the scholarship.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → Full tuition fee cover <br />
                                → Living cost AUD 37,207AUD to $37,207/year
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                For More Information - {" "}
                                <a
                                    href="https://www.mq.edu.au/study/admissions-and-entry/scholarships/international/asean-10-000-early-acceptance-scholarship"
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    University of Sydney International Scholarship
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
            < BlueAccordion title='3. University of New South Wales(UNSW) International Scholarship' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`UNSW scholarship offers financial aid to support international undergraduate and postgraduate students commencing full-time study.`} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → International students commencing full-time study at UNSW. <br />
                                → Should be a citizen of India or a citizen of an eligible country.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → Full tuition fee scholarships <br />
                                → Partial tuition fee scholarships <br />
                                → Living allowances
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                For More Information - {" "}
                                <a
                                    href="https://www.mq.edu.au/study/admissions-and-entry/scholarships/international/asean-10-000-early-acceptance-scholarship"
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    University of New South Wales International Scholarship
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
