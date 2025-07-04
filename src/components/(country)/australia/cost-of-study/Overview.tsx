import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Overview() {
    const tableData = [
        {
            level: 'Bachelor Degree',
            cost: 'AU$20,000 to AU$45,000',

        },
        {
            level: 'Masters Degree',
            cost: 'AU$22,000 to AU$50,000',
        },
        {
            level: 'Doctoral Degree ',
            cost: 'AU$20,000 to AU$42,000',
        }
    ];

    const tableData2 = [
        {
            categories: 'Accommodation',
            cost: '90 – 440',
        },
        {
            categories: 'Groceries and Eating Out',
            cost: '140 – 280',
        },
        {
            categories: 'Utilities (Gas, Electricity)',
            cost: '10 – 20',
        },
        {
            categories: 'Phone and Internet',
            cost: '15 – 30',
        },
        {
            categories: 'Public Transport',
            cost: '30 – 60',
        },
        {
            categories: 'Entertainment',
            cost: '80 – 150',
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle title='Costs in Australia' description='Overview of Study ' />
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Tuition Fees</p>
                <Description description='Here is a quick overview of the estimated tuition fees in Australia based on the level of study:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Level of Program', 'Estimated Fees'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>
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
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Living Expenses</p>
                <Description description='Apart from tuition, day-to-day living costs in Australia are also crucial to consider. Below is a breakdown of typical weekly expenses across different categories:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Expense Category', 'Weekly Cost (AU$)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.categories}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.cost}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <Description description='These expenses may vary depending on the university and the city you live in.' />
                <CTAButton buttonText='Use the Tool!' onClick={() => window.location.href = '/cost-of-studying-abroad'} description='Use Our Cost of Studying Abroad Tool to Find Out How Much Funds You Need' />
            </div>
        </div>
    )
}
