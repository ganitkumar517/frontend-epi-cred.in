import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function TuitionFee() {
    const tableData = [
        {
            programType: 'Humanities',
            publicTuition: '€100–€350/semester',
            privateTuition: '€5,000–€20,000/year',
            approxINR: '481240 – 1924960',
        },
        {
            programType: 'Engineering/Tech',
            publicTuition: '€100–€350/semester',
            privateTuition: '€5,000–€26,000/year (Bachelor’s)',
            approxINR: '481240 – 2502448',
        },
        {
            programType: 'Business',
            publicTuition: '€100–€350/semester',
            privateTuition: '€5,000–€20,000/year',
            approxINR: '481240 – 1924960',
        },
        {
            programType: 'MBA',
            publicTuition: '€5,000–€10,000+/year',
            privateTuition: 'Up to €65,000/program',
            approxINR: '6256120',
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Tuition Fees in ' title=' the Germany by Program ' />
            <div className='flex flex-col gap-4'>
                <Description description='When it comes to tuition fees in Germany, here’s how costs vary by program type and university:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Program Type', 'Public University Tuition', 'Private University Tuition', 'Approx Amount (INR)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/4'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.programType}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.publicTuition}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.privateTuition}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.approxINR}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}
