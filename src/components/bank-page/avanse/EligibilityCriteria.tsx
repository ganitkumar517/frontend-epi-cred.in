import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const EligibilityCriteria = () => {
    const table3Data = [
        {
            bank: 'Applicant Type',
            amount: ['- Must be an Indian citizen aged 18 years or above ',
                '- Admission confirmation from an Avanse-approved university or course required before final loan disbursement ',
                '- Must have a financially eligible co-applicant residing in India ',]
        },
        {
            bank: 'Co-Applicant',
            amount: ['- Must be an Indian citizen and a close blood relative (parent, legal guardian, sibling, etc.)',
                '- Must have a valid bank account in India and be capable of signing cheques',
                '- Acts as the primary debtor for the loan',]
        },

    ];
    return (
        <div className='flex flex-col justify-center  pt-16 px-4 md:px-10 lg:px-20' >
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
                Eligibility criteria for
                <span className='text-gradient'> Avanse Financial Services</span>
            </h2>
            <p className=' md:text-sm text-xs   font-light py-6'>Curious whether you qualify for an abroad education loan from Avanse? Read the listed eligibility criteria for both students and co-borrowers.</p>
            <div className=" overflow-auto max-w-[1280px]  mx-auto mt-6  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Applicant Type', 'Eligibility Criteria'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 text-[12px] sm:text-[14px]'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className=' text-[12px] sm:text-[14px]'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} >
                                        <ul className=" pl-4">
                                            {row.amount.map((item, idx) => (
                                                <li key={idx} className="md:text-sm text-xs">{item}</li>
                                            ))}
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
