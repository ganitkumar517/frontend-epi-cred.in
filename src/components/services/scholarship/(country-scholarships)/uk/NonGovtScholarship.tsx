import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

export default function NonGovtScholarship() {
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
            scholarship: 'Not Available',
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
            scholarship: 'Available',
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
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='Non-Government ' description='Scholarships' />
            <BlueAccordion title={`1. Women's Scholarships from the British Council`} description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`The primary goal of the British council UK scholarships for Indian students is to encourage women with backgrounds in science, technology, engineering, and mathematics (STEM) to pursue postgraduate studies in the United Kingdom. The primary goals of the scholarship are to close the gender gap and boost female participation.`} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers:</p>
                            <div className='font-light'>
                                → Cover academic fees, <br />
                                → Visa and health coverage fees.  <br />
                                → Living allowances and other economic support.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility: </p>
                            <div className='font-light'>
                                → Indian women with a STEM background. <br />
                                → Belong to the middle class and lower middle class. <br />
                                → It requires an English proficiency certificate like IELTS, TOEFL, or equivalent.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Application Period:</p>
                            <div className='font-light'>
                                The application form opens from either December or January, and deadlines vary from university to university.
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
            <PurpleAccordion title='2. Charles Wallace India Trust Scholarships ' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <div className='md:text-sm text-xs font-light'>
                            Charles Wallace India Trust (CWIT) UK scholarships for Indian Students aim to support Indian professionals in the arts, heritage conservation, and humanities. The scholarship covers 10 months of financial aid to the Indian students. The CWIT partnership with the University of Oxford, Ruskin School of Art, provides scholarships to students. For more details, you can check out the CWIT official website and contact them from the given email  <a
                                href="mailto:graduate@rsa.ox.ac.uk"
                                className="hover:underline text-[#4479CE]"
                            >
                                graduate@rsa.ox.ac.uk
                            </a>`
                        </div>
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers:</p>
                            <div className='font-light'>
                                → Covers living expenses <br />
                                → Accommodation in the UK and other allowances. <br />
                                → International Travel cost of £700.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility: </p>
                            <div className='font-light'>
                                → Indian citizenship and reside in India. <br />
                                → Age between 25 and 38. <br />
                                → Must be an undergraduate, diploma, or any professional qualification with a specialization subject. <br />
                                → Meet English language proficiency tests like IELTS, TOEFL, or equivalent. <br />
                                → Must not have received a CWIT grant within the last five years. <br />
                                → Minimum three years of professional experience in a relevant field.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Application Period:</p>
                            <div className='font-light'>
                                The application form starts from December/January for each university, and the deadline is usually in January.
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
            <BlueAccordion title='3. Felix Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`The Felix UK scholarship for Indian students offers financial aid to underprivileged students from India. Students get scholarships at three universities- the University of Oxford, the University of Reading, and SOAS, University of London, to pursue postgraduate studies.`} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers:</p>
                            <div className='font-light'>
                                → Full tuition fees, <br />
                                → Living expenses and other allowances.  <br />
                                → UK to India return airfare.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility: </p>
                            <div className='font-light'>
                                → Indian citizenship. <br />
                                → Meet English language proficiency tests like IELTS, TOEFL, or equivalent.  <br />
                                → Good marks in an undergraduate degree. <br />
                                → Based on good academics and a financially underprivileged background.
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Application Period:</p>
                            <div className='font-light'>
                                The application form starts from December/January for each university, and the deadline is usually in January.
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
        </div>
    )
}
