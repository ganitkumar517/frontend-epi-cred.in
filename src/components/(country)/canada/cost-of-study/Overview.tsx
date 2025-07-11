import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Overview() {
    const tableData = [
        {
            level: 'Undergraduate (Avg.)',
            cost: 'CA$29,714/year',
            notes: 'Equivalent to US$22,500'
        },
        {
            level: 'Humanities',
            cost: 'CA$5,542/year',
            notes: 'Among the cheapest'
        },
        {
            level: 'Dentistry',
            cost: 'CA$21,717/year',
            notes: 'One of the most expensive'
        },
        {
            level: 'Medicine',
            cost: 'CA$14,162/year',
            notes: 'Among the cheapest'
        },
        {
            level: 'Business & Management',
            cost: 'CA$6,827/year',
            notes: 'Lower than national average'
        },
        {
            level: 'Postgraduate (Avg.)',
            cost: 'CA$17,744/year',
            notes: 'Equivalent to US$13,437'
        },
        {
            level: 'Regular MBA',
            cost: 'CA$27,397/year',
            notes: 'Equivalent to US$20,747'
        },
        {
            level: 'Executive MBA',
            cost: 'CA$56,328/year',
            notes: 'Equivalent to US$42,657'
        },
    ];

    const tableData2 = [
        {
            level: 'Visa Requirement Minimum',
            cost: 'CA$10,000/year',
            notes: 'CA$11,000 if studying in Quebec'
        },
        {
            level: 'On-Campus Accommodation',
            cost: 'CA$3,000 – CA$7,500/year',
            notes: 'May include meal plans'
        },
        {
            level: 'Private Shared Accommodation',
            cost: 'CA$8,400/year + bills',
            notes: 'Rent varies by city; Toronto & Vancouver are the most expensive '
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle title='Costs in Canada' description='Overview of Study ' />
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Tuition Fees</p>
                <Description description='Here is a table showing the tuition fees for various programs in Canada, including average costs and some specific fields: ' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Level of Program', 'Cost (in CAD)', 'Notes'].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.level}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.cost}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.notes}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Living Expenses</p>
                <Description description='Below is a table outlining the estimated living expenses and visa requirements for students studying in Canada: ' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Level of Program', 'Cost (in CAD)', 'Notes'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData2.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.level}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.cost}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.notes}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <Description description='All these expenses can vary slightly based on which university you choose and the location you live in. ' />
                <CTAButton buttonText='Use the Tool!' onClick={() => window.location.href = '/cost-of-studying-abroad'} description='Use Our Cost of Studying Abroad Tool to Find Out How Much Funds You Need' />
            </div>
        </div>
    )
}
