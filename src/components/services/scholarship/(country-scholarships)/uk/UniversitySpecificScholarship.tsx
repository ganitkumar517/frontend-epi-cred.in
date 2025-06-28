import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

export default function UniversitySpecificScholarship() {
    const tableData = [
        {
            degree: 'Bachelor’s ',
            scholarship: 'Not Available',
        },
        {
            degree: 'Master’s',
            scholarship: 'Available ',
        },
        {
            degree: 'PhD (Doctoral) ',
            scholarship: 'Available',
        },
    ];
    const tableData3 = [
        {
            degree: 'Bachelor’s ',
            scholarship: 'Not Available',
        },
        {
            degree: 'Master’s',
            scholarship: 'Available ',
        },
        {
            degree: 'PhD (Doctoral) ',
            scholarship: 'Not Available',
        },
    ];
    const tableData2 = [
        {
            degree: 'Bachelor’s ',
            scholarship: 'Not Available',
        },
        {
            degree: 'Master’s',
            scholarship: 'Available ',
        },
        {
            degree: 'PhD (Doctoral) ',
            scholarship: 'Available ',
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='University Specific ' description='Scholarships' />
            <BlueAccordion title={`1. University of Oxford – Clarendon Fund `} description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`The Clarendon Fund offers financial aid to students with excellent academic records from around the world to pursue postgraduate studies at the University of Oxford. `} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers:</p>
                            <div className='font-light'>
                                → Full tuition fees. <br />
                                → Annual financial grant for living allowances. <br />
                                → Financial Grant: £15,009 per year.(INR 1,727865)
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility: </p>
                            <div className='font-light'>
                                → Indian citizenship. <br />
                                → Based on a good academic record.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Application Period:</p>
                            <div className='font-light'>
                                The Clarendon Scholarship is automatically considered when you apply for a program at the University of Oxford.
                            </div>
                        </div>
                        <div>
                            <TableContainer className='!rounded-none' component={Paper}>
                                <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table" className='!font-sarabun'>
                                    <TableHead>
                                        <TableRow sx={{ backgroundColor: '#640075' }}>
                                            {['Degree', 'Scholarship Availability'].map(
                                                (header, index) => (
                                                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>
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
                                                <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.degree}</TableCell>
                                                <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.scholarship}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. Gates Cambridge Scholarship – University of Cambridge' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <div className='md:text-sm text-xs font-light'>
                            The Gate Cambridge scholarship is one of the most competitive and fully funded scholarships that help international students around the world to study at the university of Cambridge.
                        </div>
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers:</p>
                            <div className='font-light'>
                                → Full tuition fees. <br />
                                → Allowances –  £20,000 per year approx. (INR 2,303,820).
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility: </p>
                            <div className='font-light'>
                                → Indian citizenship. <br />
                                → Based on good academic record.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Application Period:</p>
                            <div className='font-light'>
                                Apply for a postgraduate course at Cambridge and separately complete the Gates Cambridge application by the December/January deadline.
                            </div>
                        </div>
                        <div>
                            <TableContainer className='!rounded-none' component={Paper}>
                                <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table" className='!font-sarabun'>
                                    <TableHead>
                                        <TableRow sx={{ backgroundColor: '#640075' }}>
                                            {['Degree', 'Scholarship Availability'].map(
                                                (header, index) => (
                                                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>
                                                        {header}
                                                    </TableCell>
                                                )
                                            )}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {tableData2.map((row, index) => (
                                            <TableRow
                                                key={index}
                                                sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                            >
                                                <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.degree}</TableCell>
                                                <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.scholarship}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </div>
                    </div>
                </div>
            } />
            < BlueAccordion title='3. University of Birmingham – Global Master Scholarship ' description={
                <div className='flex flex-col gap-6' >
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`The scholarship offers financial support to students who demonstrate outstanding academic performance and is available only for Master’s degree programs. `} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers:</p>
                            <div className='font-light'>
                                → Financial aid of £ 5,000 ( approx. INR 5,75,955) for tuition fees.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility: </p>
                            <div className='font-light'>
                                → Indian citizenship. <br />
                                → Based on a good academic record. <br />
                                → Meet the English language requirements of the university.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Application Period:</p>
                            <div className='font-light'>
                                No Separate application needed to apply for this scholarship.
                            </div>
                        </div>
                        <div>
                            <TableContainer className='!rounded-none' component={Paper}>
                                <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table" className='!font-sarabun'>
                                    <TableHead>
                                        <TableRow sx={{ backgroundColor: '#640075' }}>
                                            {['Degree', 'Scholarship Availability'].map(
                                                (header, index) => (
                                                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>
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
                                                <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.degree}</TableCell>
                                                <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun md:text-sm text-xs'>{row.scholarship}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </div>
                    </div>
                </div>
            } />
        </div >
    )
}
