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
            university: 'Technical University of Munich',
            averageAnnualFees: '€72–€85 depending on campus location',
        },
        {
            university: 'Ludwig-Maximilians-Universität München',
            averageAnnualFees: '€85 per semester',
        },
        {
            university: 'Freie Universitaet Berlin',
            averageAnnualFees: '€304.40 per semester',
        },
        {
            university: 'ESMT Berlin',
            averageAnnualFees: '€35,000 (Masters); MBA: €28,000–€64,800; Doctoral: No fees, stipends provided',
        },
        {
            university: 'WHU – Otto Beisheim School of Management',
            averageAnnualFees: <div>€9,050 per semester (Bachelors)<br /> €32,200–€39,600 (Masters)<br /> €36,000–€48,500 (MBA)<br /> Doctoral: No tuition for internal, €1,000 admission + €3,000/semester for external</div>,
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
            <DescriptionToTitle description='Tax While ' title=' Working' />
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <PointWithCheck description={<span><span className='font-bold'>Tax-Free Allowance:</span> As of January 2025, students can earn up to €556 per month (or €6,672 per year) from a mini-job without paying income tax. If your annual income remains below the general tax-free allowance (currently €10,908 per year for Tax Class 1), you do not pay income tax.</span>} />
                <PointWithCheck description={<span><span className='font-bold'>When Taxes Apply:</span> If your monthly income exceeds €556 (mini-job threshold) or your annual earnings surpass €10,908, you will be required to pay income tax. For monthly gross earnings above €950, wage taxes may be due, typically withheld directly from your salary.</span>} />
                <PointWithCheck description={<span><span className='font-bold'>Social Security:</span> For mini-jobs (up to €556/month in 2025), you are generally exempt from full social security contributions. If you earn more, you may have to contribute to health, pension, and unemployment insurance.</span>} />
                <PointWithCheck description={<span><span className='font-bold'>Tax Refunds:</span> If the taxes are cut off from your salary, but your total annual income is below the tax-free limit, you can file the tax return (Steuereklärung) to regain some paid or all taxes.</span>} />
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' Top Universities of Germany' description='Tuition Fees in ' />
                <Description description='Want to study at one of Germany’s top universities? Here’s what you can expect to pay in tuition fees:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University', 'Average Annual Fees Range (€)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>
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
                                    <TableCell sx={{ border: '1px solid black' }}>{row.averageAnnualFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' in Germany' description=' Affordable Universities' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <Description description='Germany is a great option for Indian students who want quality education, international exposure, and better career opportunities. The country is quite affordable, especially because most students study in public universities. These universities offer good education at fees that are similar to what you pay in Indian colleges. So, you don’t need to worry about spending a huge amount. All the universities we talked about above are budget-friendly and provide excellent value.' />
                </div>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle description='Choose EpiCred for ' title=' Your Education Loan' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <Description description='To meet these expenses, most of the students take education loans. Now, many students face challenges while they try to take an education loan. This is completely normal, as dealing with something new and trying to understand various terms and conditions can feel overwhelming. That’s exactly where EpiCred comes in to support you. We are already partnered with many banks and NBFCs such as SBI, Avanse, IDFC First Bank, Auxilo, Credila, and many more. We will help you find the best education loan for you based on your profile. Additionally, we will take care of everything from the documentation to disbursement, and you do not even need to spend a single penny for this. Our loan advisors will be helping you with every step.' />
                    <CTAButton description='Need Help with Education Loan? Click Here' buttonText='Talk To Our Expert' onClick={() => window.location.href = "#form"} />
                </div>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle description='Money-Saving Tips for ' title=' Students Studying Abroad ' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={<span><span className='font-bold'>Create a Monthly Budget:</span> List all your income sources and expenses. Track your spending to avoid surprises. </span>} />
                    <PointWithCheck description={<span><span className='font-bold'>Prioritize Essentials:</span> Spend first on rent, food, transport, and study materials before leisure activities.</span>} />
                    <PointWithCheck description={<span><span className='font-bold'>Cook at Home:</span> Cooking your meals is usually cheaper and healthier than eating out.</span>} />
                </div>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={getPrizeFromUrl()}
                onClickName="cost-of-study-canada"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    )
}
