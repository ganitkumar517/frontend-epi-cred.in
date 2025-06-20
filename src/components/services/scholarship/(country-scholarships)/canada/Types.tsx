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
                    name: 'Banting Postdoctoral Fellowship',
                    feature: 'A stipend of CAD 70,000 per year',
                },
                {
                    name: 'Canadian Commonwealth Scholarship and Fellowship Plan',
                    feature: 'Covers all tuition fees at the Canadian host university',
                },
                {
                    name: 'Ontario Trillium Scholarship',
                    feature: 'Full tuition fees coverage',
                },
                {
                    name: 'Vanier Canada Graduate Scholarships',
                    feature: 'CAD 50,000 per year for three years',
                },
            ],
        },
        {
            category: 'University Specific Scholarships',
            rows: [
                {
                    name: 'University of Toronto: Lester B. Pearson International Scholarship ',
                    feature: 'Full residence support for 4 years ',
                },
                {
                    name: 'McGill University: Entrance Scholarships ',
                    feature: 'CAD 3,000–12,000 per year for up to 4 years ',
                },
                {
                    name: 'York University: Global Leader of Tomorrow Scholarships ',
                    feature: 'You can get upto CAD 80,000 as award ',
                },
                {
                    name: 'Carleton University: Prestige Scholarships ',
                    feature: 'Covers tuition fees',
                },
            ],
        },
        {
            category: 'Private and NGO-funded scholarships ',
            rows: [
                {
                    name: 'Inlaks Shivdasani Foundation Scholarship ',
                    feature: 'Covers living expenses and travel allowance ',
                },
                {
                    name: 'KC Mahindra Scholarships for Post-Graduate Studies Abroad ',
                    feature: 'Interest-free loan scholarship',
                },
                {
                    name: 'JN Tata Endowment for Higher Education',
                    feature: 'Partial travel grants or gift scholarships for top applicants',
                },
                {
                    name: 'Narotam Sekhsaria Scholarship ',
                    feature: 'Interest-free loan of up to INR 20 lakhs',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='Types of Scholarships ' description=' Available in Canada ' />
            <Description description='Indian students can apply for various types of scholarships in Canada: ' />
            <ColorCard data={[
                {
                    title: 'Government-funded Scholarships',
                    description: 'These are offered by the Canadian government to attract global talent.'
                },

                {
                    title: 'Private & NGO-funded Scholarships',
                    description: 'These are provided by private organizations or Indo-Canadian collaborations.'
                },
                {
                    title: 'University-specific Scholarships',
                    description: 'Many universities offer entrance scholarships, merit-based aid, and need-based financial support.'
                },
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
            <Description description='Here’s a list of some of the most popular and generous scholarships you should consider:' />
        </div>
    )
}
