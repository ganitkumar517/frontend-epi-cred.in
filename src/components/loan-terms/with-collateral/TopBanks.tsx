import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const TopBanks = () => {
    const tableData = [
        {
            bank: 'ICICI Bank',
            amount: 'Up to ₹3 Crores ',
            rate: '9.65% - 14.15% ',
            tenure: 'Course + 6 months ',
            collateral: 'Offers unsecured loans for select high-ranking universities abroad or top domestic colleges',
        },
        {
            bank: 'UBI ',
            amount: 'Up to ₹1.5 Cr ',
            rate: '9.25% - 10.5% 00% ',
            tenure: 'Course + 12 months   ',
            collateral: 'No collateral required, valid co-applicants are father, mother, brother, uncle.',
        },
        {
            bank: 'PNB ',
            amount: 'Up to ₹1.5 Cr ',
            rate: '9.25% – 10.5% ',
            tenure: 'Course + 12 months   ',
            collateral: 'Specializing in education loans, CIT covers the full cost of education',
        },
        {
            bank: 'BOB ',
            amount: 'Up to ₹1.5 Cr ',
            rate: 'Competitive Rates ',
            tenure: 'Course + 12 months   ',
            collateral: 'Custom-tailored loan plans, fast disbursement, and wide course coverage',
        },
        {
            bank: 'Axis Bank ',
            amount: 'Need-based ',
            rate: '10.75% – 11.5%    ',
            tenure: 'Course + 6 months   ',
            collateral: 'Flexible terms, easy digital application, support for mid-tier universities',
        },
        {
            bank: 'Bank of India ',
            amount: 'Up to ₹1.5 Cr ',
            rate: 'Competitive Rates ',
            tenure: 'Course + 6 months   ',
            collateral: 'Strong support for STEM, MBA courses; quick approvals  ',
        },


    ]
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Top Banks & Institutions Offering
                <span className='text-gradient'> Collateral Loans  </span>
            </h2>
            <div className="w-full overflow-x-auto     mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Lender', ' Loan Amount', 'Interest Rate', 'Moratorium Period '].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className=' text-xs md:text-sm'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className=' text-xs md:text-sm'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' text-xs md:text-sm'>{row.amount}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' text-xs md:text-sm'>{row.rate}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' text-xs md:text-sm'>{row.tenure}</TableCell>

                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}

export default TopBanks

