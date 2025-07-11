import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function TuitionFee() {
    const tableData = [
        {
            category: 'Humanities, Education, Arts',
            fees: '9,150 – 22,000',
        },
        {
            category: 'Business & Management',
            fees: '10,000 – 25,000',
        },
        {
            category: 'Science & Engineering',
            fees: '10,000 – 25,000 (can go up to 30,000)',
        },
    ];
    const tableData2 = [
        {
            factor: 'Humanities, Education, Arts ',
            cost: '9,950 – 20,000',
        },
        {
            factor: 'Business & Management',
            cost: '10,000 – 30,000',
        },
        {
            factor: 'Science & Engineering ',
            cost: '10,000 – 25,000 (can go up to 28,600)',
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <TitleToDescription title='Tuition Fees ' description=' in the Ireland by Program ' />
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Undergraduate Programs</p>
                <Description description='Below is the tuition fee range for undergraduate programs in Ireland by course/discipline. Notably, Science & Engineering fees can go up to €30,000 per year.' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Course/Discipline', 'Fees (EUR/year)'].map(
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
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Postgraduate/master's Programs </p>
                <Description description='The following table presents the tuition fee range for postgraduate/master’s programs in Ireland by course/discipline, with Business & Management programs reaching up to €30,000 annually:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Course/Discipline', 'Fees (EUR/year)'].map(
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
            </div>
        </div>
    )
}
