import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function TuitionFee() {
    const tableData = [
        {
            category: 'Overall Average (International)',
            tuitionCAD: 'CA$29,714/year',
            tuitionINR: 'INR 18,13,554',
        },
        {
            category: 'Humanities',
            tuitionCAD: 'CA$5,542/year',
            tuitionINR: 'INR 3,38,062',
        },
        {
            category: 'Dentistry',
            tuitionCAD: 'CA$21,717/year',
            tuitionINR: 'INR 13,25,737',
        },
        {
            category: 'Medicine',
            tuitionCAD: 'CA$14,162/year',
            tuitionINR: 'INR 8,64,882',
        },
        {
            category: 'Business & Management',
            tuitionCAD: 'CA$6,827/year',
            tuitionINR: 'INR 4,16,447',
        },
    ];
    const tableData2 = [
        {
            note: '4% increase from previous year',
            tuitionCAD: 'CA$17,744',
            tuitionINR: 'INR 10,82,384',
        },
    ];
    const tableData3 = [
        {
            school: 'Rotman (University of Toronto)',
            tuitionUSD: '$85,000',
            tuitionINR: 'INR 70,55,000',
            duration: '2 years',
            notes: 'Among the most expensive in Canada',
        },
        {
            school: 'Ivey (Western University)',
            tuitionUSD: '$70,000',
            tuitionINR: 'INR 58,10,000',
            duration: '1 year',
            notes: 'One-year intensive program',
        },
        {
            school: 'Desautels (McGill University)',
            tuitionUSD: '$70,000',
            tuitionINR: 'INR 58,10,000',
            duration: '1-2 years',
            notes: 'Top 10 program',
        },
        {
            school: 'HEC Montréal',
            tuitionUSD: '$26,000',
            tuitionINR: 'INR 21,58,000',
            duration: '1 year',
            notes: 'Affordable option among top schools',
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <TitleToDescription title='Tuition Fees ' description=' in the Canada by Program ' />
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Undergraduate Programs</p>
                <Description description='Here is a table showing the average tuition fees for various undergraduate programs in Canada, along with their approximate costs in INR. Notably, humanities programs are among the most affordable, while dentistry ranks among the highest:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Course/Category', 'Average Tuition (CA$)', 'Average Tuition Fees (INR)'].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.category}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.tuitionCAD}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.tuitionINR}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Postgraduate/master's Programs </p>
                <Description description='Below is the average tuition fee for postgraduate/master’s programs in Canada, along with the approximate cost in INR:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Average Tuition (CA$)', 'Approx. Tuition (INR)', 'Notes'].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.tuitionCAD}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.tuitionINR}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.note}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>MBA Programs</p>
                <Description description='Here is a snapshot of tuition fees for select MBA programs in Canada. These represent some of the top business schools, each varying in cost and program length:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Business School', 'Tuition (US$)', 'Approx. Tuition (INR)', 'Program Duration ', 'Notes '].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/5'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData3.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.school}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.tuitionUSD}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.tuitionINR}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.duration}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.notes}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}
