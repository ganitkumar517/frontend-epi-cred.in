import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function TuitionFee() {
    const tableData = [
        {
            category: 'Humanities & Arts',
            tuition: '20,000 – 45,000',
        },
        {
            category: 'Business & Management',
            tuition: '22,000 – 50,000',
        },
        {
            category: 'Science',
            tuition: '28,000 – 50,000',
        },
        {
            category: 'Engineering',
            tuition: '28,000 – 50,000',
        },
        {
            category: 'Information Technology',
            tuition: '20,000 – 45,000',
        },
        {
            category: 'Law',
            tuition: '22,000 – 50,000',
        },
    ];

    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <TitleToDescription title='Tuition Fees ' description=' in the Australia by Program ' />
            <div className='flex flex-col gap-4'>
                <Description description='Tuition fees in Australia vary depending on the level of study, the course, and the university. Generally, undergraduate programs are more affordable than postgraduate and professional degrees. Below is a breakdown of average annual tuition costs by program type to help you plan your budget effectively.' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Courses/ Discipline', 'Typical Annual Tuition Fee'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }}>{row.tuition}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <Description description='Fees can vary significantly depending on the university, course, and city.' />
            </div>
        </div>
    )
}
