import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const ChooseEpicred = () => {
    const tableData = [
        {
            bank: 'ICICI Bank',
            amount: 'Up to ₹75 lakhs',
            rate: '10.5% – 12.5%',
            tenure: 'Up to 15 years',
            collateral: 'Offers unsecured loans for select high-ranking universities abroad or top domestic colleges',
        },
        {
            bank: 'Union Bank of India  ',
            amount: '₹40 lakhs  ',
            rate: '10.00% ',
            tenure: 'Up to 15 years  ',
            collateral: 'No collateral required, valid co-applicants are father, mother, brother, uncle.',
        },
        {
            bank: 'HDFC Credila  ',
            amount: '₹50 lakhs  ',
            rate: '10.5% ',
            tenure: 'Up to 12 years  ',
            collateral: 'Specializing in education loans, CIT covers the full cost of education',
        },
        {
            bank: 'Avanse Financial  ',
            amount: '₹40 lakhs  ',
            rate: '11.25% – 13%   ',
            tenure: 'Up to 15 years  ',
            collateral: 'Custom-tailored loan plans, fast disbursement, and wide course coverage',
        },
        {
            bank: 'InCred Finance  ',
            amount: '₹40 lakhs  ',
            rate: '11.5% – 18%   ',
            tenure: 'Up to 15 years  ',
            collateral: 'Flexible terms, easy digital application, support for mid-tier universities',
        },
        {
            bank: 'Auxilo Finserve  ',
            amount: '₹40 lakhs  ',
            rate: '11% – 15.1%  ',
            tenure: 'Up to 15 years  ',
            collateral: 'Strong support for STEM, MBA courses; quick approvals  ',
        },
        {
            bank: 'Prodigy Finance  ',
            amount: 'Up to 2,20,000 USD',
            rate: '~8.35% APR onwards ',
            tenure: 'Up to 15 years  ',
            collateral: 'No collateral or co-applicant required; for top global universities (esp. MBA/MS)  ',
        },

    ]
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Why choose EpiCred for the Abroad Education loan
                <span className='text-gradient'> without collateral?  </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                EpiCred serves thousands of students to pursue their dream of studying abroad or domestic institution. Now it's time for you to step up, and here are the reasons why only EpiCred is best for the education loan without collateral:
            </p>
            <div className="w-full overflow-x-auto  max-w-[1260px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Lender', 'Maximum Loan Amount', 'Interest Rate (Approx.)', 'Repayment Tenure', 'Special Features'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='text-xs md:text-sm'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.amount}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.rate}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.tenure}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.collateral}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}

export default ChooseEpicred

