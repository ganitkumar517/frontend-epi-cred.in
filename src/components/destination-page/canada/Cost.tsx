import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Cost = () => {
    const tableData = [
        {
            bank: 'Undergraduate (Avg.)',
            amount: 'CAD29,714/year',
            rate: 'Equivalent to USD22,500',
        },
        {
            bank: 'Humanities',
            amount: 'CAD5,542/year',
            rate: 'Among the cheapest',
        },
        {
            bank: 'Dentistry',
            amount: 'CAD21,717/year',
            rate: 'One of the most expensive',
        },
        {
            bank: ' Medicine',
            amount: 'CAD14,162/year',
            rate: 'Lower than national average',
        },
        {
            bank: 'Business & Management',
            amount: 'CAD6,827/year',
            rate: 'Lower than national average',
        },
        {
            bank: 'Postgraduate (Avg.)',
            amount: 'CAD17,744/year',
            rate: 'Equivalent to USD13,437',
        },
        {
            bank: 'Regular MBA',
            amount: 'CAD27,397/year',
            rate: 'Equivalent to USD20,747',
        },
        {
            bank: 'Executive MBA',
            amount: 'CAD56,328/year',
            rate: 'Equivalent to USD42,657',
        }

    ]


    const tableDatass = [
        {
            bank: 'Visa Requirement Minimum',
            amount: 'CAD10,000/year',
            rate: 'CAD11,000 if studying in Quebec',
        },
        {
            bank: 'On-Campus Accommodation',
            amount: 'CAD3,000 – CAD7,500/year',
            rate: 'May include meal plans',
        },
        {
            bank: 'Private Shared Accommodation',
            amount: 'CAD8,400/year + bills',
            rate: 'Rent varies by city; Toronto & Vancouver are the most expensive',
        },

    ]

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Cost of Education
                <span className='text-gradient'> in Canada</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Now, let’s understand if you are an Indian student who wants to go to Canada for higher studies, how much on average you will be spending. Many factors will affect you, from tuition fees to travel and living costs and so on. Let’s understand these expenses through these tables:
            </p>
            <h3 className='text-sm lg:text-xl md:text-base   font-bold text-center'>
                <span className='text-gradient'> Tuition Fee</span>
            </h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The following table outlines tuition costs for Indian students across different fields and levels of education in Canada, from affordable humanities to premium courses like dentistry and MBA.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Study Level', 'Annual Tuition Fees (CAD)', 'Notes'].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className=' md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' md:text-sm text-xs'>{row.amount}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' md:text-sm text-xs'>{row.rate}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='text-sm lg:text-xl md:text-base    font-bold text-center'>
                <span className='text-gradient'> Living Costs</span>
            </h3>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell
                                    colSpan={3}
                                    sx={{
                                        color: '#fff',
                                        fontWeight: 'bold',
                                        border: '1px solid black',
                                        textAlign: 'center'
                                    }}
                                    className='md:text-sm text-xs'
                                >
                                    Living Costs
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableDatass.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amount}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.rate}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className=' text-justify  md:text-sm text-xs  font-light'>All these expenses can vary slightly based on which university you choose and the location you live in.</p>
        </div>
    )
}

export default Cost

