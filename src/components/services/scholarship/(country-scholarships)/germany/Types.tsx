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
                    name: 'DAAD Scholarships ',
                    feature: 'Monthly stipend (€992–€1,300), travel allowance, health insurance, language course fees, family benefits ',
                    eligibility: `Master's, PhD, Research`
                },
                {
                    name: 'Erasmus+ ',
                    feature: 'Monthly stipend (€300–€450), travel grants, tuition fee waivers',
                    eligibility: 'Bachelor’s, Master’s'
                },
                {
                    name: 'Deutschland stipendium',
                    feature: 'Monthly stipend of €300, awarded based on merit and need',
                    eligibility: `Bachelor's, Master's`
                },
            ],
        },
        {
            category: 'Private Scholarships',
            rows: [
                {
                    name: `Heinrich Böll Foundation Scholarships`,
                    feature: 'Monthly stipend (€850–€1,200), research allowances, family support',
                    eligibility: `Master's, PhD`
                },
                {
                    name: `Konrad-Adenauer-Stiftung Scholarships`,
                    feature: 'Monthly stipend (€850), health insurance, travel allowance, language courses',
                    eligibility: `Master's, PhD`
                },
                {
                    name: `Friedrich Ebert Stiftung Scholarships`,
                    feature: 'Monthly stipend up to €1,350, health insurance, family allowance ',
                    eligibility: `Bachelor's, Master's, PhD`
                },
            ],
        },
        {
            category: 'University Specific Scholarships',
            rows: [
                {
                    name: 'Goethe Goes Global Scholarship',
                    feature: 'Monthly Stipend (€1,000), mentorship, and research opportunities.',
                    eligibility: `Master's`
                },
                {
                    name: 'KLU Merit-Based Scholarships',
                    feature: 'Tuition fee waivers (25%–100%), based on academic excellence',
                    eligibility: `Bachelor's, Master's`

                },
                {
                    name: 'CBS International Business School Scholarships',
                    feature: 'Tuition fee reductions, merit-based awards',
                    eligibility: `Bachelor’s, Master’s`
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='Types of Scholarships ' description=' Available in Germany' />
            <Description description='There are three main categories of scholarships, and they are further divided into merit-based and need-based. All the scholarships have different eligibility criteria, and you must check this to avoid confusion. These three main categories are:' />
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
