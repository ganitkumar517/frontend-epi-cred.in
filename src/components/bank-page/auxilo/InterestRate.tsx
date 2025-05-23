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
            parameter: 'Interest Formula',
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
        <div className='flex flex-col justify-center items-center gap-8 mt-10'>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
                Interest Rate for
                <span className='text-gradient'>  Auxilo Education Loan</span>
            </h2>
            <p className='text-[#3A3A3A] text-justify py-2 md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light'>
                When financing your higher education, it is important to know the interest rate. InCred Finance provides education loans at competitive interest rates.
                InCred’s education loan interest rates start from 10.75%. This will change depending on various factors and thus can go upwards. Factors like whether you are taking a secured or unsecured loan, and your academic profile matter a lot. Plus, your target university and the chosen destination are also major factors.
            </p>
            <div className="overflow-auto w-full px-4 lg:px-20 max-w-[950px]">
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Parameter', 'Domestic Education', 'International Education'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.parameter}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.domestic}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.international}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className="flex flex-col gap-10 lg:px-20 md:px-10 px-4 mt-10 w-full">
                <p className='md:text-sm text-xs font-light text-justify'>The Spread is dependent on the borrower’s profile. Let us look at the factors that can affect it:</p>

                <div className="grid grid-cols-1  md:gap-5 gap-5">
                    {[
                        "Your academic profile",
                        "Ranking of the university where you want to study ",
                        "Your choice of country and the course ",
                        "Repayment capacity of the co-borrower provided by you ",
                        "Employment prospects post-course completion ",
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4">
                            <SendIcon className="text-[#1F3F77] mt-1" />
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
