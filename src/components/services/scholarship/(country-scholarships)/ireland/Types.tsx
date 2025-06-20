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
                    name: 'Government of Ireland International Education Scholarships ',
                    feature: 'You get a complete tuition fee waiver ',
                },
                {
                    name: 'Government of Ireland Postgraduate Scholarship Programme ',
                    feature: 'You can get a stipend of €22,000 per year ',
                },
            ],
        },
        {
            category: 'Non-Government Scholarships',
            rows: [
                {
                    name: 'Inlaks Shivdasani Foundation Scholarship ',
                    feature: 'You receive a stipend for living expenses',
                },
                {
                    name: `Fulbright-Nehru Master's Fellowships`,
                    feature: 'Various expenses covered',
                },

            ],
        },
        {
            category: 'University Specific Scholarships',
            rows: [
                {
                    name: 'Global Excellence Scholarships (UCD)',
                    feature: 'You may get full fee waiver',
                },
                {
                    name: 'Global Excellence Undergraduate & Postgraduate Scholarships (TCD) ',
                    feature: '1-year scholarships valued between €3000 to €5000 each ',
                },
                {
                    name: 'International Student Scholarships (University of Galway) ',
                    feature: 'A large part of your tuition fees will be waived ',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='Types of Scholarships ' description=' Available in Ireland' />
            <Description description='There are three main categories of scholarships, and they are further divided into merit-based and need-based. All the scholarships have different eligibility criteria, and you must check this so there is no state of perplexity. These three main categories are:' />
            <ColorCard data={[
                {
                    title: 'Government Scholarships',
                    description: 'These are offered by the Irish government to attract global talent. '
                },
                {
                    title: 'Non-Government Scholarships ',
                    description: 'These are provided by private organizations or collaborations.'
                },
                {
                    title: 'University-Specific Scholarships',
                    description: 'Many universities offer entrance scholarships, merit-based aid, and need-based financial support.'
                }
            ]} />
            <Description description='Let’s understand them one by one with some popular options.' />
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
        </div>
    )
}
