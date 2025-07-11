import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';


const Why = () => {

    const tableData = [
        { costType: 'Housing & Utilities', amountAUD: 'AUD 1,200 – 2,000', amountINR: '₹67,200 – ₹1,12,000' },
        { costType: 'Public Transport', amountAUD: 'AUD 150 – 200', amountINR: '₹8,400 – ₹11,200' },
        { costType: 'Private Transport', amountAUD: 'AUD 2,600/month (annual avg.)', amountINR: '₹1,45,600' },
        { costType: 'Food & Groceries', amountAUD: 'AUD 300 – 600', amountINR: '₹16,800 – ₹33,600' },
        { costType: 'Clothing & Shoes', amountAUD: 'AUD 150 – 250', amountINR: '₹8,400 – ₹14,000' },
        { costType: 'Entertainment', amountAUD: 'AUD 100 – 200', amountINR: '₹5,600 – ₹11,200' },
        { costType: 'Personal Care & Hygiene', amountAUD: 'AUD 60 – 100', amountINR: '₹3,360 – ₹5,600' },
        { costType: 'Health Insurance (OSHC)', amountAUD: 'AUD 45 – 60', amountINR: '₹2,520 – ₹3,360' },
        { costType: 'Miscellaneous', amountAUD: 'AUD 100 – 200', amountINR: '₹5,600 – ₹11,200' },
    ]


    return (
        <div className='flex flex-col gap-6  lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Why Understanding the  <span className='text-gradient'> cost of living in Australia is Important? </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                To know the cost of living in Australia, first understand the basic essential need and then estimate the cost.<br />
                Understanding living costs helps you:
            </p>
            <ul className="list-disc pl-6 text-justify  md:text-sm text-xs  font-light">
                <li>Plan instead of scrambling every month</li>
                <li>Avoid calling home for emergency assistance.</li>
                <li>Focus more on your studies, less on your wallet.</li>
                <li>Feel secure, knowing what's coming.</li>
            </ul>
            <p className=' text-justify  md:text-sm text-xs  font-light'>Knowing your numbers gives you a real advantage, so plan your budget before moving to Australia.</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center md:mt-6 mt-4'>
                Average Monthly <span className='text-gradient'> Living Expense in Australia </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light '>
                According to Numbeo, Indian students in Australia typically spend between AUD 1,400 and AUD 2,200 per month, excluding accommodation. That's roughly ₹89,865 in Indian currency, depending on lifestyle and location. The factors affecting the monthly cost of living in Australia are accommodation, food, transportation, utilities, miscellaneous, etc. The amount varies depending on your city, housing, and lifestyle.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-semibold'>
                Here's a quick comparison:
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Expense Category', 'Approx. Monthly Cost (AUD)', 'Approx. Monthly Cost (INR)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.costType}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountAUD}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountINR}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>

    )
}

export default Why

