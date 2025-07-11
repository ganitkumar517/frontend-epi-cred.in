import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Overview() {
    const tableData = [
        {
            level: "Undergraduate",
            tuitionType: "Tuition (Private Universities)",
            description: "Set by individual institutions",
            typicalCost: "Up to €20,000 (approx. ₹ 19,24,960) per year"
        },
        {
            level: "Master’s",
            tuitionType: "Tuition (Consecutive Programs)",
            description: "For students continuing from related bachelor’s in Germany",
            typicalCost: "Usually free"
        },
        {
            level: "Master’s",
            tuitionType: "Tuition (Non-Consecutive, Public Univ.)",
            description: "For students with bachelor’s from outside Germany",
            typicalCost: "Around €20,000 (approx. ₹ 19,24,960) per year"
        },
        {
            level: "Master’s",
            tuitionType: "Tuition (Non-Consecutive, Private Univ.)",
            description: "Set by private universities",
            typicalCost: "Up to €30,000 (approx. ₹ 28,87,440) per year"
        },
        {
            level: "PhD",
            tuitionType: "Tuition",
            description: "Applies after the first six semesters",
            typicalCost: "Usually free for 6 semesters"
        }
    ];

    const tableData2 = [
        {
            particulars: 'Average Living Costs (Germany)',
            amountEUR: '€10,200/year',
            amountINR: '₹918,000'
        },
        {
            particulars: 'Living Costs (Munich)',
            amountEUR: '€12,000/year',
            amountINR: '₹1,080,000'
        },
        {
            particulars: 'Shared Flat Rent (Average)',
            amountEUR: '€280/month',
            amountINR: '₹25,200'
        },
        {
            particulars: 'Student Hall Rent (Average)',
            amountEUR: '€234/month',
            amountINR: '₹21,060'
        },
        {
            particulars: 'Food',
            amountEUR: '€168/month',
            amountINR: '₹15,120'
        },
        {
            particulars: 'Clothing',
            amountEUR: '€42/month',
            amountINR: '₹3,780'
        },
        {
            particulars: 'Transport',
            amountEUR: '€94/month',
            amountINR: '₹8,460'
        },
        {
            particulars: 'Telephone, Internet, TV License',
            amountEUR: '€31/month',
            amountINR: '₹2,790'
        },
        {
            particulars: 'Work/Study Materials',
            amountEUR: '€20/month',
            amountINR: '₹1,800'
        },
        {
            particulars: 'Visa Fee',
            amountEUR: '€60 (one-time)',
            amountINR: '₹5,400'
        },
        {
            particulars: 'Visa Financial Proof (Yearly Living Cost)',
            amountEUR: '€8,700/year',
            amountINR: '₹783,000'
        },
        {
            particulars: 'Health Insurance (If Not Covered)',
            amountEUR: '€80/month',
            amountINR: '₹7,200'
        }
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle title='Costs in Germany' description='Overview of Study ' />
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Tuition Fees</p>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <Description description='The table below provides information about typical tuition fees to study in Germany for different levels of programs.' />
                    <TableContainer className='!rounded-none' component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Level of Study', 'Type of Tuition', 'Description', 'Typical Cost'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/4'>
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
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.level}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.tuitionType}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.description}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.typicalCost}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <Description description='Apart from tuition fees, students in Germany usually pay a small semester fee of up to €250. This covers enrolment, admin, and sometimes student services. Many students also buy a Semesterticket, which lets them use public transport for six months. If you take too long to finish your course (more than four extra semesters), you might need to pay a long-term fee. Students in need can also apply for financial aid through BAföG, which is partly a grant and partly a loan.' />
                </div>
            </div>
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Living Costs</p>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <Description description='Here is a clear breakdown of the living costs you will need to budget for as an international student in Germany:' />
                    <TableContainer className='!rounded-none' component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Cost Type', 'Amount (€)', 'Approx Amount (INR)'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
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
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.particulars}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.amountEUR}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.amountINR}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <Description description='These expenses may vary depending on the university and the city you live in.' />
                    <CTAButton buttonText='Use the Tool!' onClick={() => window.location.href = '/cost-of-studying-abroad'} description='Use Our Cost of Studying Abroad Tool to Find Out How Much Funds You Need' />
                </div>
            </div>
        </div>
    )
}
