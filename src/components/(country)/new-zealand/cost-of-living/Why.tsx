import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Why = () => {
    const tableData = [
        { costType: 'Housing Rent (1 Bedroom Rent)', amountNZD: '430 – 490', amountINR: '₹22,000 – ₹26,000' },
        { costType: 'Food Expenses (Grocery)', amountNZD: '200 – 250', amountINR: '₹10,000 – ₹13,000' },
        { costType: 'Public Transportation (Bus Pass and Metro Card)', amountNZD: '170 – 200', amountINR: '₹8,800 – ₹10,300' },
        { costType: 'Phone and Internet Network', amountNZD: '100', amountINR: '₹5,200' },
        { costType: 'Clothing', amountNZD: '200 – 300', amountINR: '₹10,300 – ₹15,500' },
        { costType: 'Health Expenses', amountNZD: '50 – 100', amountINR: '₹2,600 – ₹5,200' },
        { costType: 'Day-to-day Necessities', amountNZD: '50', amountINR: '₹2,600' },
        { costType: 'Miscellaneous Expenses', amountNZD: '100 – 200', amountINR: '₹5,200 – ₹10,300' },
    ]
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Why Understanding the  <span className='text-gradient'> cost of living in New Zealand is Important? </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                To get a better idea about the budget and address all the factors of the cost of living in New Zealand is important. Planning always helps, and if you are moving to New Zealand for higher studies, then it is recommended to plan all the expenditure and budget analysis the real-time cost and avoid overspending.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-semibold'>
                Understanding the cost of living helps in:
            </p>
            <ul className="list-disc pl-6 text-justify  md:text-sm text-xs  font-light">
                <li>Focus more on studies, not on expenses.</li>
                <li>Better budget and finance management.</li>
                <li>Feel secure and know the real value of money.</li>
                <li>Better understanding of financial budget preparation and management.</li>
                <li>Feel confident and prepare for what to do next after the completion of higher education.</li>
            </ul>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center md:mt-6 mt-4'>
                Average Monthly <span className='text-gradient'> Living Expense in New Zealand </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>The average monthly cost of living in New Zealand are dependent on these expenses, like housing rent, food, transport, internet, bills etc.</p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Particulars', 'Average Monthly Expenditure (in NZD)', 'Monthly Living Expenses in New Zealand (INR) Approximately'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>
                                        {row.costType}
                                    </TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>
                                        {row.amountNZD}
                                    </TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>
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

