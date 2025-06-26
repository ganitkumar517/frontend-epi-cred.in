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
                    name: 'Australia Award Scholarship',
                    feature: 'Fully funded, covers tuition, travel, living allowance & OSHC.',
                    eligibility: 'Masters, PhD'
                },
                {
                    name: 'Destination Australia Scholarship ',
                    feature: 'Yearly stipend of AUD 15,000/ year.',
                    eligibility: 'Bachelor’s, Master’s'
                },
                {
                    name: 'Research Training Program',
                    feature: 'Stipend of AUD 33,500–AUD 45,000 per annum',
                    eligibility: 'PhD, Research Degrees'
                },
            ],
        },
        {
            category: 'Private Scholarships',
            rows: [
                {
                    name: `Rotary Peace Fellowship `,
                    feature: 'Full tuition fees, accommodation, travel, etc ',
                    eligibility: 'Masters'
                },
                {
                    name: `Westpac Future Leaders`,
                    feature: 'Up to AUD 120,000 over 2-3 years.',
                    eligibility: 'Masters'
                },
                {
                    name: `Macquarie University Early Acceptance`,
                    feature: 'Annual Stipend AUD 10,000.',
                    eligibility: 'Bachelors, Masters'
                },
            ],
        },
        {
            category: 'University Specific Scholarships',
            rows: [
                {
                    name: 'University of Melbourne Graduate Research Scholarships',
                    feature: 'Full fee offset, living allowance AUD 34,400/year, relocation grant, OSHC',
                    eligibility: 'PhD, Graduate, Research,'
                },
                {
                    name: 'University of Sydney International Stipend Scholarship (USYDIS)',
                    feature: 'Stipend AUD 41,753/year, relocation allowance, tuition fee offset',
                    eligibility: 'PhD, Research'

                },
                {
                    name: 'UNSW International Scholarships',
                    feature: 'UNSW International Scholarships',
                    eligibility: 'Bachelor’s, Master’s'
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='Types of Scholarships ' description=' Available in Australia' />
            <Description description='There are three main categories of scholarships, and they are further divided into merit-based and need-based. All the scholarships have different eligibility criteria, and you must check this so there is no state of perplexity. These three main categories are:' />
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
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-center'>Scholarship</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-center'>Key Feature</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-center'>Eligibility Criteria</TableCell>

                            </TableRow>
                        </TableHead>
                    </Table>
                </TableContainer>
                <div className='w-full bg-[#640075] text-center py-4 text-white mt-2.5 rounded-t-md'>{tableData[0].category}</div>
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black', borderRadius: '0px' }}>
                        <TableBody>
                            {tableData[0].rows.map((row, index) => (
                                <TableRow
                                    key={row.name}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>{row.name}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='w-1/3' >{row.feature}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='w-1/3' >{row.eligibility}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <div className='w-full bg-[#640075] text-center py-4 text-white border border-black'>{tableData[1].category}</div>
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableBody>
                            {tableData[1].rows.map((row, index) => (
                                <TableRow
                                    key={row.name}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>{row.name}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='w-1/3' >{row.feature}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='w-1/3' >{row.eligibility}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <div className='w-full bg-[#640075] text-center py-4 text-white border border-black'>{tableData[2].category}</div>
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableBody>
                            {tableData[2].rows.map((row, index) => (
                                <TableRow
                                    key={row.name}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>{row.name}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='w-1/3' >{row.feature}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='w-1/3' >{row.eligibility}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}
