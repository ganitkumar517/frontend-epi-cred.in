import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';


const EligibilityCriteria = () => {

    const tableData = [
        {
            student: 'Indian citizen (18+ years)',
            coApplicant: 'Indian citizen',
        },
        {
            student: 'Confirmed admission in any Auxilo-recognised course or university (before disbursal)',
            coApplicant: 'Parent/Sibling/Guardian/Relative of the applicant',
        },
        {
            student: 'Loan Processing Time',
            coApplicant: 'Must have Indian bank account with cheque writing facility Acts as primary loan applicant(debtor) ',
        },

    ];

    return (
        <div className='flex flex-col justify-center items-center  mt-12'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
                Eligibility criteria for
                <span className='text-gradient'>  Auxilo Financial Services</span>
            </h2>
            <p className=' w-full text-left md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-6'>
                Listed are the eligibility criteria for both students and co-applicants for an Auxilo Finserv education loan:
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
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.coApplicant}</TableCell>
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
