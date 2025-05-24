import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const ImportantTerm = () => {

    const table3Data = [
        {
            bank: 'Principle Amount',
            amount: 'The total amount of money borrowed from the lender, on which interest is calculated.',
        },
        {
            bank: 'Interest Rate',
            amount: 'The cost of borrowing, expressed as a percentage (fixed or floating).',
        },
        {
            bank: 'Repayment Tenure',
            amount: 'The duration over which the borrower must repay the loan typically ranges from 5 to 15 years. ',
        },
        {
            bank: 'Margin Money',
            amount: 'The borrowers contribution to total education costs; lenders cover the rest.',
        },
        {
            bank: 'Prepayment Penalty',
            amount: 'A fee that is charged by lenders if a borrower pays off their loan earlier than scheduled. This may vary by lender and should be clarified before signing any agreement. ',
        },
        {
            bank: 'Grace Period',
            amount: 'Time after course completion to start repayments (usually 6 months).  ',
        },
    ];


    return (
        <div className='flex flex-col justify-center items-center mt-16 px-4' >
                <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>What Important Terms Do You Need To Remember While Taking An     <span className='text-gradient'> Domestic Education Loan?</span> </h2>
                <p className='lg:px-20 md:px-10  md:text-sm text-xs px-4 py-3' >But when you are in the stage of comparing your education loan options available from different lenders, you will need to remember some basic terms. Here is the table: </p>
                <div className="overflow-auto w-full max-w-[880px] px-4 lg:px-20 mt-10">
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Terms', 'Detail'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>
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
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.bank}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.amount}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
    )
}

export default ImportantTerm
