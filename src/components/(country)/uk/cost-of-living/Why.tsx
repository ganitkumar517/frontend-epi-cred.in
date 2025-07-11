import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';


const Why = () => {

    const tableData = [
        { costType: 'Rent (Outside London)', amountGBP: '£500 – £800', amountINR: '52,500 – 84,000' },
        { costType: 'Rent (In London)', amountGBP: '£800 – £1,200', amountINR: '84,000 – 1,26,000' },
        { costType: 'Food and Groceries', amountGBP: '£150 – £300', amountINR: '15,750 – 31,500' },
        { costType: 'Public Transport', amountGBP: '£40 – £100', amountINR: '4,200 – 10,500' },
        { costType: 'Mobile and Internet', amountGBP: '£30 – £50', amountINR: '3,150 – 5,250' },
        { costType: 'Entertainment', amountGBP: '£40 – £100', amountINR: '4,200 – 10,500' },
        { costType: 'Personal/Miscellaneous', amountGBP: '£50 – £100', amountINR: '5,250 – 10,500' },
    ]


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Why Understanding the  <span className='text-gradient'> cost of living in UK is Important? </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Let's understand why planning the cost of living is important. Before shifting to the UK, the importance of budget planning and key points related to the cost-of-living Understanding the cost of living helps in budget planning and financial management.
            </p>
            <ul className="list-disc pl-6 text-justify  md:text-sm text-xs  font-light">
                <li>Prepare a realistic budget plan.</li>
                <li>Finding the right place to live and which thing suits your budget.</li>
                <li>Understanding the essential costs helps to avoid running out of money.</li>
                <li>Planning and savings goals for better budget management.</li>
                <li>Reduce unwanted mental stress, and you can confidently and easily manage your cost of living in UK.</li>
            </ul>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center md:mt-6 mt-4'>
                Average Monthly <span className='text-gradient'> Living Expense in UK </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>The cost of living in the United Kingdom is largely relies on various parameters, namely accommodation location, lifestyle, eating habits, and transport. Typically, the approximate monthly expenditure of international students residing in the UK varies between £900 to £1,200 per month in suburban locations and £1.300 to £1,400 in metropolitan cities such as London, etc.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Here are the comprehensive average monthly spending parameters and the real data and analysis by experts:
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Expense Category', 'Avg. Monthly Cost (GBP)', 'Avg. Monthly Cost (INR)'].map(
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
        </div>

    )
}

export default Why

