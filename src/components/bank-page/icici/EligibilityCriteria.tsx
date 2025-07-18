import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';



const EligibilityCriteria = () => {

    const tableData = [
        {
            student: 'Nationality',
            coApplicant: 'Must be an Indian citizen',
        },
        {
            student: 'Age Limit',
            coApplicant: ['Minimum: 16 years',
                'Maximum: 35 years'],
        },
        {
            student: 'Academic Qualification',
            coApplicant: 'Minimum: 10+2 or Diploma (for UG/PG/PG Diploma applicants)',
        },
        {
            student: 'Academic Record ',
            coApplicant: 'Minimum 60% marks in qualifying exams',
        },
        {
            student: 'Admission Requirement',
            coApplicant: 'Confirmed admission into an accredited and ICICI-approved institution ',
        },
        {
            student: 'Eligible Programs',
            coApplicant: 'Graduate, Postgraduate, PG Diploma (Professional Education)',
        },
        {
            student: 'Loan Sanction Basis',
            coApplicant: ['Pre-admission sanction',
                ' - Entrance exams (e.g., GRE, GMAT)',
                ' - 12th/HSC results',]
        },
        {
            student: 'Loan Amount',
            coApplicant: ['- Domestic: Up to ₹1 crore ',
                '- International: Up to ₹3 crore',]
        },
        {
            student: 'University Criteria',
            coApplicant: 'Must be listed/recognized/accredited in India or abroad',
        },

    ];

    const table3Data = [
        {
            bank: 'Relation to Applicant',
            amount: ['Must be: ',
                '- Father, Mother, Brother, Sister, Spouse ',
                '- Maternal/Paternal Uncle',]
        },
        {
            bank: 'Income Requirement',
            amount: 'Must have a stable income and be financially sound'
        },
        {
            bank: 'Eligible for Security',
            amount: ['Can provide: ',
                '- Property (House/Flat) ',
                '- Fixed Deposit (FD) ',
                ' - ICICI Home Loan(cross - collateralization)']
        },
    ];

    return (
        <div className='flex flex-col justify-center gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
                Eligibility criteria for
                <span className='text-gradient'>  ICICI Bank Education Loan</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs font-light'>
                Before applying for an education loan with ICICI Bank both students and co-applicants need to verify whether they meet the following listed criteria.
            </p>
            <div className="overflow-auto w-full  max-w-[1280px] mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Student', 'Co-applicant'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-xs md:text-sm'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.student}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>
                                        <ul className="pl-4">
                                            {Array.isArray(row.coApplicant) ? row.coApplicant.map((item: string, idx: number) => (
                                                <li key={idx} className="md:text-sm text-xs">{item}</li>
                                            )) : <li className="md:text-sm text-xs">{row.coApplicant}</li>}
                                        </ul>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-6'>
                Co-Applicant
                <span className='text-gradient'> Criteria</span>
            </h2>
            <div className=" overflow-auto max-w-[1070px]  mx-auto   w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Applicant Type', 'Eligibility Criteria'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-xs md:text-sm'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {table3Data.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>
                                        <ul className="pl-4">
                                            {Array.isArray(row.amount) ? row.amount.map((item: string, idx: number) => (
                                                <li key={idx} className="text-xs md:text-sm">{item}</li>
                                            )) : <li className="text-xs md:text-sm">{row.amount}</li>}
                                        </ul>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}

export default EligibilityCriteria
