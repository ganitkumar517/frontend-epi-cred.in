import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Introducation = () => {
    const table3Data = [
        {
            bank: 'Loan Amount',
            amount: '100% of education cost',
        },
        {
            bank: 'Interest Rate',
            amount: '10.50% – 13.50%',
        },
        {
            bank: 'Processing Fee',
            amount: '0.5% to 1.0% of the loan amount',
        },
        {
            bank: 'Processing Time',
            amount: '7 to 10 working days',
        },
        {
            bank: 'Margin Money',
            amount: 'NIL (No upfront contribution required)',
        },
        {
            bank: 'Moratorium Period',
            amount: 'Course duration + 1 year (payment holiday period) ',
        },
        {
            bank: 'Repayment Tenure',
            amount: 'Course duration + 1 year (payment holiday period) ',
        },
        {
            bank: 'Up to 15 years',
            amount: 'Collateral-free options available ',
        },
        {
            bank: 'Collateral Requirement',
            amount: 'Collateral-free options available',
        },
        {
            bank: 'Covers Living Expenses',
            amount: 'Yes, living costs included in the loan coverage',
        },
    ];
    return (
        <div className='flex flex-col gap-6 md:text-sm text-xs lg:px-20 md:px-10 px-4 mt-16 font-light text-justify'>
            <p>Avanse Financial Services is a Non-Banking Financial Service regulated by the RBI (Reserve Bank of India). It specializes in providing customized and collateral-free education loans to students pursuing higher studies in India or overseas. Students can experience a hassle-free loan process regardless of their financial background</p>
            <p>Overseas Education loan offered by Avanse typically covers over 2000+ universities and colleges, as well as more than 27,000 pre-approved courses across 50+ countries. Students do not need to wait for months for approval and disbursement of funds anymore. With Avanse’s easy and efficient loan application process students can focus on their academic journey leaving behind any financial stress.</p>
            <p>Whether you are looking to pursue professional courses, vocational training, or higher education, Avanse ensures that students can secure the financial support necessary to make their dreams a reality. Read this article to get a comprehensive understanding of education loans by Avanse.</p>

            <div className=" overflow-auto  w-full max-w-[1280px] mx-auto  mt-10">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Features', 'Detail'].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.amount}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <style>{`
        .MuiTableCell-root {
          font-family: Sarabun, sans-serif !important;
        }
      `}</style>

            </div>

        </div>
    )
}

export default Introducation
