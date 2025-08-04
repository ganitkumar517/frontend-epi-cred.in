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
        <div className='flex flex-col justify-center  pt-16 px-4 md:px-10 lg:px-20' >
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Expenses Covered Under
                <span className='text-gradient'> Education Loans</span>
            </h2>
            <p className='md:text-sm text-xs py-6  font-light text-justify'>For international students education costs exceed more than just tuition fees. It depends on various other factors like accommodation costs, airfare costs, and many more. With Avanse education loan students can focus more on their education and less on finances. Listed are the expenses covered by the education loan by Avanse</p>
            <div className=" overflow-auto max-w-[1280px]  mx-auto my-6  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075', border: '1px solid black' }}>
                                {['Expense Type', 'Coverage Details'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.amount}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className='md:text-sm text-xs py-6  font-light text-justify'>Worried about your future out-of-pocket expenses? First, figure out what those would be. Talk to our financial experts today to understand the finances involved in pursuing your higher education.  </p>
            <a href='#form' className='mx-auto'>
                <button
                    className="shin bg-custom-effect p-2 w-full lg:w-[180px] md:text-base text-sm rounded-lg text-white font-bold hover:scale-105 transition-custom mx-auto mt-6"
                >
                    Talk To Our Expert
                </button>
            </a>
        </div>
    )
}

export default Expenses
