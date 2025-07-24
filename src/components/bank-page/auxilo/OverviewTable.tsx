import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

export default function OverviewTable() {
    const tableData = [
        {
            feature: 'Eligible Countries',
            details: 'USA, UK, Canada, Australia, New Zealand, Singapore, Germany, Ireland, UAE, and other recognized destinations',
        },
        {
            feature: 'Processing Fee (PF)',
            details: '2% of the sanctioned loan amount or as per the sanction letter',
        },
        {
            feature: 'Loan Processing Time',
            details: '7 to 10 working days',
        },
        {
            feature: 'Margin Money',
            details: 'Nil – 100% funding available',
        },
        {
            feature: 'Moratorium Period',
            details: 'Course duration + 1-year repayment holiday',
        },
        {
            feature: 'Repayment Tenure',
            details: 'Up to 15 years',
        },
        {
            feature: 'Prepayment Charges',
            details: 'NIL – no penalty on early repayment',
        },
        {
            feature: 'Penal Charges (Late EMI)',
            details: '18% per annum plus applicable taxes on delayed installments',
        },
    ]

    return (
        <div>
            <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 my-10 '>Here is an overview of Auxilo Finserv Education Loan:</p>
            <div className="w-full overflow-x-auto px-4  max-w-[1280px] mx-auto lg:px-20">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Feature', 'Details'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.feature}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.details}</TableCell>

                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}
