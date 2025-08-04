import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck';
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { useState } from 'react'

export default function Tax() {
    const tableData = [
        {
            university: 'Harvard University',
            UG: '$54,269 - $57,000',
            PG: '$52,456 - $54,032'
        },
        {
            university: 'Stanford University',
            UG: '$59,121 - $60,360',
            PG: '$56,487 - $58,197'
        },
        {
            university: 'Massachusetts Institue of Technology (MIT)',
            UG: '$59,750- $61,000',
            PG: '$53,790 - $57,590'
        },
    ];
    const tableData2 = [
        {
            university: 'University of Central Arkansas ',
            UG: '$11,350 - $13,000',
            PG: '$6,327 - $8,000'
        },
        {
            university: 'Minot State University',
            UG: '$12,900 - $21,630',
            PG: '$3,222 - $4,833'
        },
        {
            university: 'Delta State University',
            UG: '$8,435 - $10,785',
            PG: '$7,086 - $8,020'
        },
    ];

    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    const getPrizeFromUrl = () => {
        if (typeof window !== 'undefined') {
            const path = window.location.pathname; // e.g., "/forex-card"
            const segments = path.split('/').filter(segment => segment); // Split and remove empty segments
            return segments[segments.length - 1] || 'fallback-prize'; // Return last segment or fallback
        }
        return 'fallback-prize'; // Fallback for server-side rendering
    };
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Tax ' title=' While Working in USA' />
            <Description description='International students with an F-1 visa are generally required to pay federal taxes. Most F-1 visa students are considered non-resident aliens for tax purposes. If a student gets a job from on-campus or CPT, OPT, then he must be obligated to file a tax. Even students who didn’t earn any income still have to file Form 8843 required for all F-1 students to maintain legal compliance. ' />
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' Top Universities of USA' description='Tuition Fees in ' />
                <Description description='The top universities like Harvard, MIT and Stanford fees vary from $57,269 to $61,000 for undergraduate courses.' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University Name', 'Fees (Undergrad Foreign)', 'Fees (Graduate Foreign)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.university}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.UG}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.PG}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' in USA' description=' Affordable Universities' />
                <Description description='Some universities in the USA offer affordable tuition fees for international students. For example, the University of Central Arkansas and Minot State University are known for providing quality education at lower costs. The average tuition fees at these institutions range from $11,350 to $13,000 per year, depending on the course and level of study.' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University Name', 'Fees (Undergrad Foreign)', 'Fees (Graduate Foreign)'].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.university}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.UG}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.PG}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <TitleToDescription title='Choose EpiCred ' description=' for Your Education Loan' />
                <Description description='To meet these expenses most of the students take education loans. Now, many students face challenges while they try to take an education loan. This is because it is something new to them and understanding different terms and conditions can be exhausting. This is very common and that is where EpiCred can help you. ' />
                <Description description='We have already partnered with many banks and NBFCs such as SBI, Avanse, IDFC First Bank, Auxilo, Credila, and many more. We will help you find the best education loan for you based on your profile. Additionally, we will take care of everything from the documentation to disbursement, and you do not even need to spend a single penny for this. Our loan advisors will help you with every step.' />
                <CTAButton description='Need Help with Education Loan? Click Here' buttonText='Talk To Our Expert' onClick={() => window.location.href = "#form"} />
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <TitleToDescription title='Tips to Manage ' description=' and Reduce Study Costs' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"Applying for the scholarship may reduce the financial burden of tuition fees, etc."} />
                    <PointWithCheck description={"Use Students card to save on software, dining, travel, and entertainment."} />
                    <PointWithCheck description={"Explore the part time internship for extra gigs."} />
                    <PointWithCheck description={"Buy used textbooks, apply for student discounts, and attend free campus events to save more. "} />
                </div>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={getPrizeFromUrl()}
                onClickName="cost-of-study-usa"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    )
}
