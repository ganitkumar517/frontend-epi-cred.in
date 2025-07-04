import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Scholarships() {
    const tableData = [
        {
            category: 'Government Scholarships',
            rows: [
                {
                    name: 'Chevening Scholarships',
                    feature: 'Tuition fees, travel allowances, cost of visa application, other travel grants.',
                },
                {
                    name: 'Commonwealth Scholarship',
                    feature: 'Fees, travel and accommodation allowances',
                },
                {
                    name: 'Great Scholarship',
                    feature: '£10,000 for 1 year master’s program.',
                },
            ],
        },
        {
            category: 'Private Scholarship',
            rows: [
                {
                    name: `Women's Scholarships from the British Council`,
                    feature: 'You get stipend for living expenses',
                },
                {
                    name: 'Charles Wallace India Trust (CWIT)',
                    feature: 'Substantial amount given to cover costs',
                },
                {
                    name: 'Felix Scholarship',
                    feature: '50% grant and other half would be a loan',
                },
            ],
        },
        {
            category: 'University-Specific Scholarship',
            rows: [
                {
                    name: 'University of Oxford – Clarendon Fund',
                    feature: 'Full tuition and colleges fees, and accommodation.',
                },
                {
                    name: 'University of Cambridge – Gates Cambridge Scholarship',
                    feature: 'Full cost of studying including tuition fees and other allowances.',
                },
                {
                    name: 'University of Birmingham – India Outstanding Achievement Scholarship',
                    feature: 'Financial aid up to £5,000 for tuition fees.',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <TitleToDescription title='Scholarships ' description=' and Financial Aid' />
            <Description description='Scholarships and financial aid are good options to reduce the burden of heavy finances. These are some of the major scholarships that Indian students can apply for to fund their studies in the UK:' />
            <TableContainer className='!rounded-none' component={Paper}>
                <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                    <TableHead className='border-b-[10px] border-white'>
                        <TableRow sx={{ backgroundColor: '#640075' }}>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-center md:text-sm text-xs'>Scholarship</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-center md:text-sm text-xs'>Main Feature</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {tableData.map((section) => (
                            <React.Fragment key={section.category}>
                                <TableRow>
                                    <TableCell colSpan={3} sx={{ backgroundColor: '#640075', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid black' }} className='md:text-sm text-xs'>
                                        {section.category}
                                    </TableCell>
                                </TableRow>
                                {section.rows.map((row, index) => (
                                    <TableRow
                                        key={row.name}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>{row.name}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>{row.feature}</TableCell>
                                    </TableRow>
                                ))}
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <CTAButton description='Get More Insights on Scholarships' buttonText='Check our Scholarships' onClick={() => window.location.href = '/scholarships/uk'} />
        </div>
    )
}
