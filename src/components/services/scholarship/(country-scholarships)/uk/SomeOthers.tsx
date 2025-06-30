import React from 'react'
import DescriptionToTitle from '../common/DescriptionToTitle'
import Description from '../common/Description'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import HowToApply from './HowToApply';

export default function SomeOthers() {
    const tableData3 = [
        {
            availability: 'Felix Scholarship ',
            program: 'Master’s',
        },
        {
            availability: 'Charles Wallace India Trust Scholarship ',
            program: 'Master’s & Doctoral',
        },
        {
            availability: 'Amber Scholarship ',
            program: 'Bachelor’s & Master’s',
        },
        {
            availability: 'Inlaks Scholarship ',
            program: 'Master’s & Doctoral',
        },
        {
            availability: 'Aga Khan Foundation Scholarship ',
            program: 'Master’s & Doctoral',
        },
        {
            availability: 'Chevening Scholarship ',
            program: 'Master’s',
        },
        {
            availability: 'Great Scholarship ',
            program: 'Master’s',
        },
        {
            availability: 'Lady Meherbai D Tata Education Trust Scholarship ',
            program: 'Master’s, Doctoral, & Postdoctoral ',
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12'>
            <DescriptionToTitle title=' UK Scholarships For Indian Students' description='Some Other ' />
            <Description description='Here is a table showing the scholarship availability by degree level: ' />
            <div>
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table" className='!font-sarabun'>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Scholarships Availability  ', 'Study Programs'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun w-1/2'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun'>{row.availability}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun'>{row.program}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <HowToApply />
        </div>
    )
}
