import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Why = () => {
    const tableData = [
        { costType: 'Rental for 1 1-bedroom apartment', amountEUR: '€605 – €768', amountINR: '₹56,150.66 – ₹71,278.85' },
        { costType: 'Basic Utilities (Electricity, Water, etc.)', amountEUR: '€188.45', amountINR: '₹17,490.23' },
        { costType: 'Monthly Pass (Transport)', amountEUR: '€62', amountINR: '₹5,754.28' },
        { costType: 'Telephone, Internet, etc.', amountEUR: '€52.95', amountINR: '₹4,914.34' },
        { costType: 'Recreation', amountEUR: '€50', amountINR: '₹4,640.55' },
        { costType: 'Food and Drink', amountEUR: '€145', amountINR: '₹13,457.60' },
        { costType: 'Monthly Average Spend', amountEUR: '€1,184.9', amountINR: '₹1,09,971.75', isTotal: true },
    ]
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Why Understanding the  <span className='text-gradient'> cost of living in France is Important? </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                France is one of the costly nations compared to India. Certain cities are more costly than other cities. The cost of living in France is essential to understand and create your budget to stay away from financial stress.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-semibold'>
                Let's understand why the cost of living in France is important.
            </p>
            <ul className="list-disc pl-6 text-justify  md:text-sm text-xs  font-light">
                <li>Budget wisely before departure</li>
                <li>Avoid unexpected financial stress</li>
                <li>Plan if you need a loan or a scholarship</li>
                <li>Focus on your studies, not your bank balance</li>
            </ul>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center md:mt-6 mt-4'>
                Average Monthly <span className='text-gradient'> Living Expense in France </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>The average cost of living in India is around 30,000 rupees per month, but in France, the average living cost is around €700 to €1,500 (INR 68,000 to INR 1,42,000) per month.</p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Particulars', 'Average Monthly Cost (EUR)', 'Average Monthly Cost (INR)'].map(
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
                                    <TableCell sx={{ fontWeight: row.isTotal ? 'bold' : 'normal', border: '1px solid black' }} className='md:text-sm text-xs'>
                                        {row.costType}
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: row.isTotal ? 'bold' : 'normal', border: '1px solid black' }} className='md:text-sm text-xs'>
                                        {row.amountEUR}
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: row.isTotal ? 'bold' : 'normal', border: '1px solid black' }} className='md:text-sm text-xs'>
                                        {row.amountINR}
                                    </TableCell>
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

