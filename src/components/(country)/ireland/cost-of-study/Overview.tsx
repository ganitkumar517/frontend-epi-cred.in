import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Overview() {
    const tableData = [
        {
            category: 'Undergraduate',
            fees: 'From €9,750',
        },
        {
            category: 'Postgraduate',
            fees: 'From €4,000',
        },
    ];
    const tableData2 = [
        {
            factor: 'Accommodation',
            cost: '€1,013',
        },
        {
            factor: 'Food',
            cost: '€590 ',
        },
        {
            factor: 'Utilities',
            cost: '€165 ',
        },
        {
            factor: 'Local Travel (Student Leap Card)',
            cost: '€68 ',
        },
        {
            factor: 'Books & Copying',
            cost: '€120 ',
        },
        {
            factor: 'Clothing and Hygiene',
            cost: '€150',
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle title='Costs in Ireland' description='Overview of Study ' />
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Tuition Fees</p>
                <Description description='The table below shows the tuition fees for undergraduate and postgraduate programs in Ireland.' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Category', 'Fees '].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.category}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.fees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Living Expenses</p>
                <Description description='The following table outlines the estimated monthly living expenses for students in Ireland.' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Factor', 'Cost (Monthly)'].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.factor}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.cost}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <Description description='These expenses may vary depending on the university and the city you live in. ' />
                <CTAButton buttonText='Use the Tool!' onClick={() => window.location.href = '/cost-of-studying-abroad'} description='Use Our Cost of Studying Abroad Tool to Find Out How Much Funds You Need' />
            </div>
        </div>
    )
}
