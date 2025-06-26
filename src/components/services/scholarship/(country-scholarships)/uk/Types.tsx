import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'
import TitleToDescription from '../common/TitleToDescription';
import Description from '../common/Description';
import ColorCard from '../common/ColorCard';

export default function Types() {
    const tableData = [
        {
            category: 'Government Scholarships',
            rows: [
                {
                    name: 'Chevening Scholarships',
                    feature: 'Fees, Travel allowances, cost of visa application, Other Travel Grants.',
                },
                {
                    name: 'Commonwealth Scholarship ',
                    feature: 'Fees, Travel and accommodation allowances ',
                },
                {
                    name: 'Great Scholarship',
                    feature: '£10,000 for 1 year master’s program.',
                },
            ],
        },
        {
            category: 'Non-Government Scholarships',
            rows: [
                {
                    name: `Women's Scholarships from the British Council`,
                    feature: 'Fees, Living allowances, Health insurance and travel.',
                },
                {
                    name: `Charles Wallace India Trust (CWIT)`,
                    feature: '£700 for travel, fees and accommodation.',
                },
                {
                    name: `Felix Scholarship `,
                    feature: 'Fees, Accommodation and airfare. ',
                },
            ],
        },
        {
            category: 'University Specific Scholarships',
            rows: [
                {
                    name: 'University of Oxford – Clarendon Fund ',
                    feature: 'Full tuition and colleges fees, and accommodation. ',
                },
                {
                    name: 'University of Cambridge – Gates Cambridge Scholarship ',
                    feature: 'Full cost of studying including tuition fees and other allowances. ',
                },
                {
                    name: 'University of Birmingham – India Outstanding Achievement Scholarship',
                    feature: 'Financial aid up to £5,000 for tuition fees. ',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='Types of Scholarships ' description=' Available in UK' />
            <Description description='So, there are generally three main categories of scholarships, and they are further divided into merit-based and need-based. All the scholarships have different eligibility criteria, and you must check this so that there’s no confusion. These three main categories are:' />
            <ColorCard data={[
                {
                    title: 'Government Scholarships',
                    description: 'These are offered by the government to attract global talent. '
                },
                {
                    title: 'Non-Government Scholarships',
                    description: 'These are provided by private organizations or collaborations.'
                },
                {
                    title: 'University-Specific Scholarships',
                    description: 'Many universities offer entrance scholarships, merit-based aid, and need-based financial support.'
                }
            ]} />
            <div>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-center'>Scholarship</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-center'>Main Feature</TableCell>
                            </TableRow>
                        </TableHead>
                    </Table>
                </TableContainer>
                <div className='w-full bg-[#640075] text-center py-4 text-white mt-2.5 rounded-t-md'>{tableData[0].category}</div>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black', borderRadius: '0px' }}>
                        <TableBody>
                            {tableData[0].rows.map((row, index) => (
                                <TableRow
                                    key={row.name}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>{row.name}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='w-1/2' >{row.feature}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <div className='w-full bg-[#640075] text-center py-4 text-white border border-black'>{tableData[1].category}</div>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableBody>
                            {tableData[1].rows.map((row, index) => (
                                <TableRow
                                    key={row.name}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>{row.name}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='w-1/2' >{row.feature}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <div className='w-full bg-[#640075] text-center py-4 text-white border border-black'>{tableData[2].category}</div>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableBody>
                            {tableData[2].rows.map((row, index) => (
                                <TableRow
                                    key={row.name}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>{row.name}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='w-1/2' >{row.feature}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <Description description='Let’s understand them one by one with some popular options: ' />
        </div>
    )
}
