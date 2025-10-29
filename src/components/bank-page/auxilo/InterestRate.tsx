import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';


const InterestRate = () => {

    const tableData = [
        {
            parameter: 'Type of Interest Rate',
            domestic: 'Floating rate that varies with market trends',
            international: 'Market-linked floating rate that adjusts as conditions change',
        },
        {
            parameter: 'Interest Rate',
            domestic: 'Interest = Base Rate (15.10%) + Spread based on borrower profile',
            international: 'Interest = Base Rate (15.10%) + Spread based on profile and course details',
        },
        {
            parameter: 'Auxilo Base Rate',
            domestic: 'Fixed at 11%',
            international: 'Fixed at 11%',
        },
        {
            parameter: 'Spread',
            domestic: 'Added based on factors like credit score, loan amount, and course type',
            international: 'Depends on your credit profile, course, and collateral availability',
        },
    ];

    return (
        <div className='flex flex-col justify-center items-center gap-6 mt-12'>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Interest Rate for
                <span className='text-gradient'>  Auxilo Education Loan</span>
            </h2>
            <div className="overflow-auto w-full mx-auto max-w-[1280px]">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Parameter', 'Domestic Education', 'International Education'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-xs md:text-sm'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.parameter}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.domestic}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.international}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className="flex flex-col gap-10 lg:px-20 md:px-10 px-4 mt-12 w-full">
                <p className='md:text-sm text-xs font-light text-justify'>The Spread is dependent on the borrower’s profile. Let us look at the factors that can affect it:</p>

                <div className="grid grid-cols-1   gap-5">
                    {[
                        "Your academic profile",
                        "Ranking of the university where you want to study ",
                        "Your choice of country and the course ",
                        "Repayment capacity of the co-borrower provided by you ",
                        "Employment prospects post-course completion ",
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4">
                            <SendIcon className="text-[#1F3F77] w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className='md:text-sm text-xs font-light text-justify'>A unique feature you can get with Auxilo is, that if you pay full EMI during the moratorium period, Auxilo gives you an interest rate of only 10.5% irrespective of the university your university ranking.</p>

            </div>
        </div>
    )
}

export default InterestRate
