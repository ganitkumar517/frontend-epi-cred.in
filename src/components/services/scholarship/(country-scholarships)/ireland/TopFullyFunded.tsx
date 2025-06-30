import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import DescriptionToTitle from '../common/DescriptionToTitle'
import Description from '../common/Description'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import HowToApply from './HowToApply'

export default function TopFullyFunded() {
    const tableData = [
        {
            scholarship: 'Government of Ireland International Education Scholarships (GOI-IES) ',
            benefits: 'Complete Tuition fee waiver.',
        },
        {
            scholarship: 'Government of Ireland Postgraduate Scholarship Programme ',
            benefits: 'Stipend of €10,000 for one year of full-time study at NFQ levels 9 or 10 ',
        },
        {
            scholarship: 'Inlaks Shivdasani Foundation Scholarship',
            benefits: 'Scholarship provides - Tuition Fees, Stipend for living expenses and travel allowance ',
        },
        {
            scholarship: `Fulbright-Nehru Master's Fellowships `,
            benefits: 'Financial aid in Full tuition fees and provide Living Stipend etc',
        },

    ];

    return (
        <div className='flex flex-col gap-6 py-12'>
            <DescriptionToTitle title=' Scholarships for Studying in 2025 ' description='Top Fully Funded' />
            <Description description='Below is the table that consists of fully funded scholarships like Government of Ireland International education Scholarship ' />
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table" className='!font-sarabun'>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#640075' }}>
                            {['Scholarship', 'Benefits'].map(
                                (header, index) => (
                                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun w-1/2 md:text-sm text-xs'>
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
                                <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun font-bold md:text-sm text-xs'>{row.scholarship}</TableCell>
                                <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.benefits}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <HowToApply />
        </div>
    )
}
