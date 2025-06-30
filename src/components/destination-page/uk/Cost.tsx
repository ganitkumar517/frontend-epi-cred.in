import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Cost = () => {
    const tableData = [
        {
            costType: 'International UG Tuition (min)',
            amountGBP: '£10,000/year',
            amountINR: '₹1,050,000',
        },
        {
            costType: 'International UG Tuition (medical)',
            amountGBP: '£38,000/year',
            amountINR: '₹3,990,000',
        },
        {
            costType: 'International PG Tuition (classroom)',
            amountGBP: '£51,360/year',
            amountINR: '₹5,392,800',
        },
        {
            costType: 'International PG Tuition (lab)',
            amountGBP: '£7,500/year',
            amountINR: '₹787,500',
        },
        {
            costType: 'Total Average Cost (Tuition + Living)',
            amountGBP: '£22,200/year',
            amountINR: '₹2,331,000',
        },
        {
            costType: 'Living Expenses Outside London (visa req.)',
            amountGBP: '£1,023/month → £12,276/year',
            amountINR: '₹1,289,980',
        },
        {
            costType: 'Living Expenses in London (visa req.)',
            amountGBP: '£1,334/month → £16,008/year',
            amountINR: '₹1,680,840',
        },
        {
            costType: 'Rent - Average (UK)',
            amountGBP: '£148/week → ~£640/month',
            amountINR: '₹67,200/month',
        },
        {
            costType: 'Rent - London',
            amountGBP: '£185/week',
            amountINR: '₹77,700/month',
        },
        {
            costType: 'Bills & Utilities',
            amountGBP: '£70/month',
            amountINR: '₹7,350',
        },
        {
            costType: 'Food (Groceries) Weekly',
            amountGBP: '£30/month',
            amountINR: '₹12,600/month',
        },
        {
            costType: 'Books & Course Materials',
            amountGBP: '£30/month',
            amountINR: '₹3,150',
        },
    ]


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Cost of   <span className='text-gradient'> Education in the UK</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Let's break down the average cost of pursuing higher education in the UK. There are many factors that you need to consider while figuring out the cost of moving abroad. For example, your course, accommodation, food, and travel are just some things on the list.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Cost Type', 'Amount (£)', 'Amount (INR)'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountGBP}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountINR}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className='text-justify  md:text-sm text-xs  font-semibold'>Note: These costs are approximate and may vary based on university, location, and lifestyle.</p>
        </div>
    )
}

export default Cost

