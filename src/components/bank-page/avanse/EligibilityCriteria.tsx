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
            amount: ['- Must be an Indian citizen aged 18 years or above ',
                '- Admission confirmation from an Avanse-approved university or course required before final loan disbursement ',
                '- Must have a financially eligible co-applicant residing in India ',]
        },

    ];
    return (
        <div className='flex flex-col justify-center items-center pt-8 px-4' >
            <h2 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
            Eligibility criteria for 
                <span className='text-gradient'> Avanse Financial Services</span>
            </h2>
            <p className='lg:text-xl md:text-base text-sm py-8 px-4 md:px-10 lg:px-20 font-light'>Curious whether you qualify for an abroad education loan from Avanse? Read the listed eligibility criteria for both students and co-borrowers.</p>
            <div className=" overflow-auto  px-4 lg:px-20 mt-10  w-full">
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Applicant Type', 'Eligibility Criteria'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold' }} className='w-1/2'>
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
                                    <TableCell sx={{ fontWeight: 'bold' }}>{row.bank}</TableCell>
                                    <TableCell>
  <ul className="list-disc pl-4">
    <li>{row.amount}</li>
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
