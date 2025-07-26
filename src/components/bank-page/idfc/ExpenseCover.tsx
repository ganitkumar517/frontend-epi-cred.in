import React from 'react'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

const ExpenseCover = () => {
    const tableData = [
        {
            feature: 'Examination Fees',
            details: ['Charges for exams, library, and lab usage.',]
        },
        {
            feature: 'Books & Materials',
            details: ['Cost of textbooks, study materials, and academic equipment.'],
        },
        {
            feature: 'Uniform & Supplies',
            details: 'Expenses for mandatory uniforms and classroom essentials.',
        },
        {
            feature: 'Living Expenses',
            details: 'Daily cost of living, including hostel or accommodation fees. ',
        },
        {
            feature: 'Travel Expenses',
            details: 'Airfare and other travel costs related to course commencement.',
        },
        {
            feature: 'Laptop/Computer',
            details: 'One-time cost for purchasing a computer or laptop for academic use.',
        },
        {
            feature: 'Overseas Health Insurance',
            details: 'International student health insurance is required by foreign institutions.',
        },
        {
            feature: 'Tuition Fees',
            details: 'Course fees of the applicants preferred program.',
        },
    ]
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center '>
                Expenses Covered
                <span className='text-gradient'> Under Education Loans</span>
            </h2>
            <div className="w-full overflow-x-auto  max-w-[1280px] mx-auto ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Expense Type', 'Details'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.feature}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.details}</TableCell>

                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className=' mt-12'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        Confused about what you need to pay for yourself and what is covered by your education loan? Talk to our financial experts today and get your finances in order.
                    </p>
                    <a href='#form'>
                        <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                            <p
                                className='font-bold text-center text-gradient '

                            >
                                Talk To Our Expert
                            </p>
                        </button>
                    </a>
                </div>
            </div>
        </div>
    )
}

export default ExpenseCover
