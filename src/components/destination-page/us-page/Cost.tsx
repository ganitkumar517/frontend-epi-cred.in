import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Cost = () => {
    const tableData = [
        {
            bank: 'Public Two-Year(In District)',
            amount: '$3,990',
            rate: '$9,610',
            tenure: '$4.030',
            collateral: '$17,630',
        },
        {
            bank: 'Public Four Year(In State)  ',
            amount: '$11,260 ',
            rate: '$12,770 ',
            tenure: '$4,820  ',
            collateral: '$28,850',
        },
        {
            bank: 'Public Four Year(Out of State)',
            amount: '$29,150',
            rate: '$12,770 ',
            tenure: '$4,820 ',
            collateral: '$46,740',
        },
        {
            bank: ' Private Nonprofit Four Year',
            amount: '$41,540 ',
            rate: '$14,650 ',
            tenure: '$5,270 ',
            collateral: '$61,460',
        }

    ]
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Cost of Education
                <span className='text-gradient'> in the USA </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Now, let's understand roughly how much it will cost if you are going to pursue higher studies in the USA. There are many factors that we should take into consideration here. Tuition fees have the biggest share of this expense, but with that, there are other expenses like study materials, travel, living expenses, and other expenses. Moreover, these expenses will differ based on factors like the program you have applied to, the type of the university, and your location. Below, I have mentioned the average costs for these factors. This will give you a basic idea about the expenses.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Institution Type', 'Tuition & Fees', 'Room & Board', 'Other Expenses', 'Total Estimated Budget'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amount}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.rate}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.tenure}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.collateral}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}

export default Cost

