import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Cost = () => {
    const tableData = [
        {
            costType: 'Undergraduate Degree (per year)',
            amountGBP: 'AU$20,000 – AU$45,000',
            amountINR: '₹13,68,000 – ₹30,78,000',
        },
        {
            costType: 'Postgraduate Degree (per year)',
            amountGBP: 'AU$22,000 – AU$50,000',
            amountINR: '₹15,09,000 – ₹34,20,000',
        },
        {
            costType: 'Doctoral Degree (per year)',
            amountGBP: 'AU$20,000 – AU$42,000',
            amountINR: '₹13,68,000 – ₹28,72,800',
        },
        {
            costType: 'Bachelor of Arts (ANU)',
            amountGBP: 'AU$42,560',
            amountINR: '₹29,13,504',
        },
        {
            costType: 'Bachelor of Science/Medical Science (ANU)',
            amountGBP: 'AU$47,940',
            amountINR: '₹32,79,456',
        },
        {
            costType: 'Graduate Programs (ANU)',
            amountGBP: 'AU$45,360 – AU$47,940',
            amountINR: '₹31,03,584 – ₹32,79,456',
        },
        {
            costType: 'PhD Program (ANU)',
            amountGBP: 'From AU$39,870',
            amountINR: '₹27,27,108',
        },
        {
            costType: 'Doctorate of Medicine and Surgery (ANU)',
            amountGBP: 'AU$85,120',
            amountINR: '₹58,28,208',
        },
        {
            costType: 'Student Services & Amenities Fee',
            amountGBP: 'Up to AU$315',
            amountINR: '₹21,546',
        },
        {
            costType: 'Domestic Tuition Fee Band 1 (Max)',
            amountGBP: 'AU$3,985',
            amountINR: '₹2,72,124',
        },
        {
            costType: 'Domestic Tuition Fee Band 2 (Max)',
            amountGBP: 'AU$8,021',
            amountINR: '₹5,48,636',
        },
        {
            costType: 'Domestic Tuition Fee Band 3 (Max)',
            amountGBP: 'AU$10,754',
            amountINR: '₹7,35,594',
        },
        {
            costType: 'Domestic Tuition Fee Band 4 (Max)',
            amountGBP: 'AU$14,640',
            amountINR: '₹10,01,376',
        },
        {
            costType: 'Graduate Course (University of Melbourne)',
            amountGBP: 'AU$20,800 – AU$77,344',
            amountINR: '₹14,22,720 – ₹52,92,729',
        },
        {
            costType: 'Living Costs (1 year minimum requirement)',
            amountGBP: 'AU$21,041',
            amountINR: '₹14,39,204',
        },
        {
            costType: 'Accommodation (weekly)',
            amountGBP: 'AU$90 – AU$440',
            amountINR: '₹6,156 – ₹30,096',
        },
        {
            costType: 'Minimum Weekly Living Expense Total',
            amountGBP: 'AU$425',
            amountINR: '₹29,070',
        },
        {
            costType: 'Student Visa Application Fee (Subclass 500)',
            amountGBP: 'AU$650',
            amountINR: '₹44,460',
        },
        {
            costType: 'Overseas Student Health Cover (3 years)',
            amountGBP: 'AU$2,101.56',
            amountINR: '₹1,43,960',
        },
    ]


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Cost of   <span className='text-gradient'> Education in the Australia</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Everyone knows that moving abroad is costly. Here, we give students an estimation of future costs they might need to bear. Before you apply for a study loan, you must understand your future expenses in Australia. There are various factors, like your chosen academic course, accommodation or travel, that might affect the overall cost of studying in Australia for 2 years.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>Now let's break down a rough estimation of the cost a student would have to bear to study abroad in Australia.  </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>It is important to remember that nothing is set in stone and the prices listed can vary:</p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Cost Type', 'Amount (AUD)', 'Amount (INR)'].map(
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

