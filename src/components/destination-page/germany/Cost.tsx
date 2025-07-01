import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Cost = () => {
    const tableData = [
        { costType: 'Average Living Costs (Germany)', amountEUR: '€10,200/year', amountINR: '₹918,000' },
        { costType: 'Living Costs (Munich)', amountEUR: '€12,000/year', amountINR: '₹1,080,000' },
        { costType: 'Shared Flat Rent (Average)', amountEUR: '€280/month', amountINR: '₹25,200' },
        { costType: 'Student Hall Rent (Average)', amountEUR: '€234/month', amountINR: '₹21,060' },
        { costType: 'Food', amountEUR: '€168/month', amountINR: '₹15,120' },
        { costType: 'Clothing', amountEUR: '€42/month', amountINR: '₹3,780' },
        { costType: 'Transport', amountEUR: '€94/month', amountINR: '₹8,460' },
        { costType: 'Telephone, Internet, TV License', amountEUR: '€31/month', amountINR: '₹2,790' },
        { costType: 'Work/Study Materials', amountEUR: '€20/month', amountINR: '₹1,800' },
        { costType: 'Visa Fee', amountEUR: '€60 (one-time)', amountINR: '₹5,400' },
        { costType: 'Visa Financial Proof (Yearly Living Cost)', amountEUR: '€8,700/year', amountINR: '₹783,000' },
        { costType: 'Health Insurance (If Not Covered)', amountEUR: '€80/month', amountINR: '₹7,200' },
        { costType: 'Semester Admin Fees (Public Univ.)', amountEUR: '€250/semester', amountINR: '₹22,500' },
        { costType: 'Private University Tuition', amountEUR: '€20,000/year', amountINR: '₹1,800,000' },
        { costType: 'PhD Semester', amountEUR: '€250/semester', amountINR: '₹22,500' },
    ]


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Cost of   <span className='text-gradient'> Education in the Germany</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Now let's break down the rough estimation of the yearly cost a student would have to bear to study abroad in Germany. Many students find it challenging to convert Euro to INR. So,  Let's simplify it!
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>Several factors can influence the overall cost, for example: </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>It is important to remember that nothing is set in stone and the prices listed can vary:</p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Cost Type', 'Amount (€)', 'Amount (INR)'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountEUR}</TableCell>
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

export default Cost

