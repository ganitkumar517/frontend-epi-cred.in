import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Expenses = () => {
    const table3Data = [
        {
            bank: 'Tuition Fees',
            amount: 'Up to 100% of the tuition fee as specified by the university or educational institute',
        },
        {
            bank: 'Living Expenses',
            amount: 'Up to 75% of total living costs, including books, laptops, and study equipment (capped at 20% of tuition fee)',
        },
        {
            bank: 'Building/Caution Deposit',
            amount: 'Up to 100% of refundable deposits, building fund, or caution money (limited to 10% of tuition fee with valid receipts)',
        },
        {
            bank: 'Travel Expenses',
            amount: 'Travel allowance up to ₹75,000 for international students covering airfare or passage costs',
        },
    ];
    return (
        <div className='flex flex-col justify-center items-center pt-8 px-4' >
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
                Expenses Covered Under
                <span className='text-gradient'> Education Loans</span>
            </h2>
            <p className='md:text-sm text-xs py-8 px-4 md:px-10 lg:px-20 font-light'>For international students education costs exceed more than just tuition fees. It depends on various other factors like accommodation costs, airfare costs, and many more. With Avanse education loan students can focus more on their education and less on finances. Listed are the expenses covered by the education loan by Avanse</p>
            <div className=" overflow-auto max-w-[1070px]  px-4 lg:px-20 my-10  w-full">
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075', border: '1px solid black' }}>
                                {['Expense Type', 'Coverage Details'].map(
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
            <p className='md:text-sm text-sm py-8 px-4 md:px-10 lg:px-20 font-light'>Worried about your future out-of-pocket expenses? First, figure out what those would be. Talk to our financial experts today to understand the finances involved in pursuing your higher education.  </p>
            <button
                className="shin bg-custom-effect p-2 w-[160px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom mx-auto"
            >
                Talk To Our Expert
            </button>
        </div>
    )
}

export default Expenses
